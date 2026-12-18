import { proximaEjecucion } from '@aula/core'
import { anotarDesenlace, registrar, vencidas } from '../repositories/scheduled-task.repository'
import { claveDeTarea, tareaDeclarada, tareasDeclaradas } from '../tasks/registry'
import { conCerrojo } from '../utils/lock'
import { TAREA_FALLIDA } from '../events/declarations'
import { emitir } from './event.service'

/**
 * El planificador (REQ-082, ADR-0003).
 *
 * ## Cómo se consigue «exactamente una vez» con varias réplicas
 *
 * Son **dos** candados, no uno, y el segundo es el que de verdad lo resuelve.
 *
 * 1. El cerrojo en Redis impide que dos réplicas entren a la vez.
 * 2. Dentro del cerrojo se **vuelve a leer la fila** y se comprueba que la
 *    hora siga vencida.
 *
 * Sin el segundo, el fallo es inevitable y además intermitente, que es la
 * peor clase. Las réplicas A y B listan las tareas vencidas en el mismo
 * segundo y las dos ven la misma. A coge el cerrojo, ejecuta, adelanta
 * `next_run_at` a dentro de una hora y suelta. B, que llevaba todo ese rato
 * esperando, coge el cerrojo tan pronto como A lo suelta y ejecuta **la misma
 * tarea por segunda vez**, porque su copia en memoria sigue diciendo que
 * está vencida. El cerrojo cumplió su parte: nunca estuvieron dentro a la
 * vez. Pero la tarea corrió dos veces igualmente.
 *
 * La relectura cierra esa puerta: B entra, mira la fila de verdad, ve que la
 * próxima ejecución es dentro de una hora y se va. De ahí que la prueba de
 * este criterio obligue a las dos réplicas a solaparse de verdad y no se
 * conforme con llamar dos veces seguidas.
 */

/** Cuánto se reserva una tarea que no dice cuánto va a tardar. */
const DURACION_POR_DEFECTO_MS = 5 * 60_000

export interface Desenlace {
  tarea: string
  /** `ejecutada`, `la tenía otro`, `ya no tocaba`, `no declarada aquí`. */
  estado: 'ejecutada' | 'ocupada' | 'ya-no-tocaba' | 'no-declarada'
  duracionMs?: number
  error?: string
}

/**
 * Da de alta en Postgres todo lo declarado en este proceso.
 *
 * Se llama al arrancar el worker. No pisa lo que haya cambiado quien
 * administra: ver `registrar` en el repositorio.
 */
export async function sincronizarDeclaraciones(ahora = new Date()): Promise<number> {
  const declaradas = tareasDeclaradas()
  for (const tarea of declaradas) {
    await registrar({
      component: tarea.componente,
      name: tarea.nombre,
      schedule: tarea.calendario,
      nextRunAt: proximaEjecucion(tarea.calendario, ahora),
    })
  }
  return declaradas.length
}

/**
 * Una pasada del planificador: mira qué toca y lo ejecuta.
 *
 * La llaman en bucle los procesos worker. Es segura de llamar desde varios a
 * la vez; de hecho, ese es el caso para el que está escrita.
 *
 * `listaYaLeida` es la lista de tareas vencidas que esta réplica vio. En
 * producción siempre se lee aquí dentro; el parámetro existe para que una
 * prueba pueda reproducir **la carrera de verdad**, que es una réplica cuya
 * lista se quedó rancia mientras otra ejecutaba. Esa carrera no se puede
 * provocar desde fuera llamando dos veces: el cerrojo no bloquea, así que la
 * segunda llamada se iría con «ocupada» sin llegar nunca a la relectura, que
 * es justo lo que hay que comprobar.
 */
export async function pasada(
  ahora = new Date(),
  listaYaLeida?: Awaited<ReturnType<typeof vencidas>>,
): Promise<Desenlace[]> {
  const pendientes = listaYaLeida ?? (await vencidas(ahora))
  const desenlaces: Desenlace[] = []

  for (const fila of pendientes) {
    const clave = claveDeTarea(fila.component, fila.name)
    const declaracion = tareaDeclarada(fila.component, fila.name)

    if (!declaracion) {
      // La tarea está en la base pero este proceso no sabe ejecutarla: su
      // módulo no está activo aquí. Otro worker la cogerá. No es un error.
      desenlaces.push({ tarea: clave, estado: 'no-declarada' })
      continue
    }

    const duracion = declaracion.duracionEsperadaMs ?? DURACION_POR_DEFECTO_MS

    const resultado = await conCerrojo(`tarea:${clave}`, duracion, async () => {
      // La relectura de la que habla el comentario de arriba. Sin esto, el
      // cerrojo solo serializa las ejecuciones duplicadas, no las evita.
      const actual = await vencidas(new Date())
      const sigueVencida = actual.some((t) => t.id === fila.id)
      if (!sigueVencida) return { estado: 'ya-no-tocaba' as const }

      const empezo = Date.now()
      try {
        await declaracion.ejecutar()
        const duracionMs = Date.now() - empezo
        await anotarDesenlace(fila.id, {
          lastRunAt: new Date(empezo),
          lastDurationMs: duracionMs,
          lastResult: 'OK',
          lastError: null,
          nextRunAt: proximaEjecucion(fila.schedule, new Date()),
        })
        return { estado: 'ejecutada' as const, duracionMs }
      } catch (error) {
        const duracionMs = Date.now() - empezo
        const texto = error instanceof Error ? error.message : String(error)
        await anotarDesenlace(fila.id, {
          lastRunAt: new Date(empezo),
          lastDurationMs: duracionMs,
          lastResult: 'FAILED',
          lastError: texto,
          // Una tarea que falla **no se reintenta en bucle**: se vuelve a
          // planificar como si hubiera ido bien. Reintentar de inmediato una
          // tarea rota es cómo se llena un disco de registro en una noche.
          // Para el trabajo que sí debe reintentarse están las colas.
          nextRunAt: proximaEjecucion(fila.schedule, new Date()),
        })
        await emitir(TAREA_FALLIDA, {
          datos: {
            tarea: fila.name,
            componente: fila.component,
            error: texto,
            duracionMs,
          },
        }).catch(() => undefined)
        return { estado: 'ejecutada' as const, duracionMs, error: texto }
      }
    })

    if (!resultado.ejecutada) {
      desenlaces.push({ tarea: clave, estado: 'ocupada' })
      continue
    }
    desenlaces.push({ tarea: clave, ...resultado.valor })
  }

  return desenlaces
}
