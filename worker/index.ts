import type { Worker } from 'bullmq'
import { initEnv } from '../server/utils/env'
import { COLAS, arrancarConsumidor, cerrarColas } from '../server/utils/queue'
import { cerrarRedis } from '../server/utils/redis'
import { usePrisma } from '../server/utils/prisma'
import { atender } from '../server/services/queue.service'
import { pasada, sincronizarDeclaraciones } from '../server/services/scheduler.service'
import { instalarTareasDelNucleo } from '../server/tasks/declarations'
import { instalarPermisosDelNucleo } from '../server/permissions/declarations'
import { OBSERVADOR_FALLIDO } from '../server/events/declarations'
import { TRABAJO_DE_REPARTO, emitir } from '../server/services/event.service'

/**
 * El proceso worker (ADR-0003).
 *
 * El mismo código base que el proceso web, arrancado de otra manera. Hace
 * dos cosas: consumir las colas y llevar el planificador. Ninguna petición
 * web hace trabajo largo; este proceso es dónde va ese trabajo.
 *
 * Se puede arrancar tantas veces como haga falta: el cerrojo distribuido se
 * encarga de que una tarea programada se ejecute una sola vez (D-02).
 */

/** Cada cuánto mira el planificador si toca algo. */
const CADENCIA_MS = 20_000

let parando = false
const consumidores: Worker[] = []

async function latido(): Promise<void> {
  while (!parando) {
    try {
      await pasada()
    } catch (error) {
      // El bucle del planificador no se rompe nunca. Si una pasada falla
      // —Postgres reiniciándose, por ejemplo—, se anota y se vuelve a
      // intentar a la siguiente. Un planificador que se muere en silencio es
      // una avería que nadie ve hasta días después.
      console.error('[planificador] la pasada falló:', error)
    }
    await new Promise((listo) => setTimeout(listo, CADENCIA_MS))
  }
}

async function arrancar(): Promise<void> {
  initEnv()
  instalarTareasDelNucleo()
  await instalarPermisosDelNucleo()
  const cuantas = await sincronizarDeclaraciones()
  console.info(`[worker] ${cuantas} tareas declaradas y sincronizadas`)

  for (const cola of COLAS) {
    const consumidor = arrancarConsumidor(cola, async (trabajo) => {
      const datos = trabajo.data as { adhocId: number; datos: unknown }
      await atender({
        adhocId: datos.adhocId,
        nombre: trabajo.name,
        datos: datos.datos,
        intento: trabajo.attemptsMade + 1,
      })
    })

    consumidor.on('failed', (trabajo, error) => {
      console.error(`[cola ${cola}] «${trabajo?.name}» falló:`, error.message)

      // Solo cuando se agotan los intentos: los fallos intermedios son
      // ruido, y un evento por cada reintento llenaría el registro con la
      // misma avería repetida cinco veces.
      const agotado = trabajo ? trabajo.attemptsMade >= (trabajo.opts.attempts ?? 1) : false
      if (!agotado || trabajo?.name !== TRABAJO_DE_REPARTO) return

      const datos = trabajo.data as { datos?: { eventLogId?: number; observador?: string } }
      void emitir(OBSERVADOR_FALLIDO, {
        datos: {
          observador: datos.datos?.observador ?? 'desconocido',
          eventoOrigen: trabajo.name,
          eventLogId: datos.datos?.eventLogId ?? 0,
          error: error.message,
          intento: trabajo.attemptsMade,
        },
      }).catch((e) => console.error('[cola] no se pudo registrar el fallo del observador:', e))
    })

    consumidores.push(consumidor)
  }

  console.info(`[worker] consumiendo ${COLAS.length} colas; planificador cada ${CADENCIA_MS} ms`)
  await latido()
}

async function parar(senal: string): Promise<void> {
  if (parando) return
  parando = true
  console.info(`[worker] ${senal}: cerrando`)
  // Cerrar los consumidores espera a que terminen los trabajos en curso. Es
  // lo que hace que un despliegue no corte un envío de correo por la mitad.
  await Promise.all(consumidores.map((c) => c.close().catch(() => undefined)))
  await cerrarColas()
  await cerrarRedis()
  await usePrisma().$disconnect()
  process.exit(0)
}

process.on('SIGTERM', () => void parar('SIGTERM'))
process.on('SIGINT', () => void parar('SIGINT'))

arrancar().catch((error) => {
  console.error('[worker] no pudo arrancar:', error)
  process.exit(1)
})
