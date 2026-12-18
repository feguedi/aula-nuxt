import type { JobsOptions } from 'bullmq'
import type { Prisma } from '@prisma/client'
import { YA_PENDIENTE, anotar, marcarEstado, porId } from '../repositories/adhoc-task.repository'
import { type NombreDeCola, useCola } from '../utils/queue'
import { manejadorDeTrabajo } from '../tasks/registry'

/**
 * Encolar trabajo diferido (REQ-083).
 *
 * El orden importa y no es intercambiable: **primero Postgres, después
 * Redis**. Al revés, un trabajo podría ejecutarse antes de que exista su
 * rastro, y si el proceso cayera en medio tendríamos trabajo hecho del que
 * no hay constancia. Así, el peor caso es un rastro sin trabajo encolado,
 * que es recuperable: la tarea de reposición lo encuentra y lo repone.
 */

export interface TrabajoEncolable {
  cola: NombreDeCola
  nombre: string
  datos: Prisma.InputJsonValue
  /** Si se repite mientras siga pendiente, no se encola dos veces. */
  claveUnica?: string | undefined
  intentos?: number | undefined
  esperarHasta?: Date | undefined
}

export class TrabajoDesconocido extends Error {
  constructor(nombre: string) {
    super(`Nadie sabe atender el trabajo «${nombre}». ¿Falta registrarlo al arrancar?`)
    this.name = 'TrabajoDesconocido'
  }
}

/**
 * Devuelve el identificador del rastro, o `null` si ya había uno igual
 * pendiente. `null` no es un fallo: es que la unicidad hizo su trabajo.
 */
export async function encolar(trabajo: TrabajoEncolable): Promise<number | null> {
  const rastro = await anotar({
    queue: trabajo.cola,
    jobName: trabajo.nombre,
    uniqueKey: trabajo.claveUnica ?? null,
    payload: trabajo.datos,
    maxAttempts: trabajo.intentos,
    runAfter: trabajo.esperarHasta,
  })

  if (rastro === YA_PENDIENTE) return null

  // El identificador del trabajo en Redis es el del rastro. Así, si la
  // reposición vuelve a encolarlo, BullMQ reconoce que es el mismo y no lo
  // duplica.
  const opciones: JobsOptions = { jobId: `adhoc-${rastro.id}` }
  if (trabajo.intentos !== undefined) opciones.attempts = trabajo.intentos
  if (trabajo.esperarHasta !== undefined) {
    opciones.delay = Math.max(0, trabajo.esperarHasta.getTime() - Date.now())
  }

  try {
    await useCola(trabajo.cola).add(
      trabajo.nombre,
      { adhocId: rastro.id, datos: trabajo.datos },
      opciones,
    )
  } catch (error) {
    // Redis no está. El rastro ya está en Postgres, así que el trabajo no se
    // ha perdido: `core.repostQueuedJobs` lo repondrá. Se deja constancia y
    // se sigue, porque tumbar la petición que pidió encolar no arregla Redis
    // y sí rompe algo que iba bien.
    console.error(
      `[colas] no se pudo encolar «${trabajo.nombre}» (rastro ${rastro.id}); queda para reposición:`,
      error,
    )
  }

  return rastro.id
}

/** El cuerpo de un consumidor: busca quién atiende y anota el desenlace. */
export async function atender(datosDelTrabajo: {
  adhocId: number
  nombre: string
  datos: unknown
  intento: number
}): Promise<void> {
  const manejador = manejadorDeTrabajo(datosDelTrabajo.nombre)
  if (!manejador) throw new TrabajoDesconocido(datosDelTrabajo.nombre)

  const rastro = await porId(datosDelTrabajo.adhocId)
  // Un trabajo ya cumplido que vuelve a aparecer no se repite. Pasa cuando la
  // reposición y Redis llegan a la vez al mismo trabajo.
  if (!rastro || rastro.status === 'DONE') return

  await marcarEstado(datosDelTrabajo.adhocId, 'RUNNING', { attempts: datosDelTrabajo.intento })

  try {
    await manejador(datosDelTrabajo.datos)
    await marcarEstado(datosDelTrabajo.adhocId, 'DONE', { lastError: null })
  } catch (error) {
    const texto = error instanceof Error ? error.message : String(error)
    const ultimo = datosDelTrabajo.intento >= rastro.maxAttempts
    // Mientras queden intentos, el estado vuelve a QUEUED: sigue pendiente.
    // Solo al agotarlos pasa a FAILED, que es lo que quiere decir «esto se
    // quedó en la cola de fallidos y alguien tiene que mirarlo».
    await marcarEstado(datosDelTrabajo.adhocId, ultimo ? 'FAILED' : 'QUEUED', {
      attempts: datosDelTrabajo.intento,
      lastError: texto,
    })
    // Se vuelve a lanzar para que BullMQ aplique el retroceso exponencial y,
    // agotados los intentos, lo deje en su conjunto de fallidos.
    throw error
  }
}
