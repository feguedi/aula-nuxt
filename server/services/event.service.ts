import type { DefinicionDeEvento } from '@aula/core'
import type { EventoEmitido } from '../events/bus'
import { observadorPorId, observadoresDe } from '../events/bus'
import {
  type ClienteDeEscritura,
  insertar,
  marcarRepartido,
  porId,
  sinRepartir,
} from '../repositories/event-log.repository'
import { encolar } from './queue.service'

/**
 * Emitir y repartir eventos (REQ-080).
 *
 * ## Los observadores no corren en la petición. Nunca.
 *
 * El criterio de aceptación pide que un observador que falla no tumbe la
 * petición que originó el evento. La forma habitual de cumplirlo es rodear
 * cada observador con un `try/catch` y seguir. Aquí se cumple de otra
 * manera: **los observadores no se ejecutan en la petición en absoluto**.
 * Emitir deja constancia y encola; quien atiende es un worker.
 *
 * La diferencia importa. Con `try/catch`, un observador que no falla pero
 * tarda cuatro segundos sigue retrasando la respuesta de quien publicó un
 * mensaje en el foro, y eso no lo arregla ningún `catch`. Con el reparto
 * diferido, el coste de un evento para quien lo provoca es un `INSERT` y un
 * `LPUSH`, pase lo que pase después. Es también lo que exige la regla 6 del
 * proyecto: ninguna petición web hace trabajo largo.
 *
 * El precio, que conviene tener presente: un observador **no puede** impedir
 * la acción que lo provocó ni participar en su transacción. Si algo tiene que
 * pasar sí o sí junto a la acción, no es un observador: es parte del servicio.
 */

export interface EntradaDeEvento<Datos> {
  datos: Datos
  actorId?: number | null
  relatedUserId?: number | null
  contextId?: number | null
  courseId?: number | null
  objeto?: { tipo: string; id: number } | null
  ip?: string | null
  /** La transacción de la acción que lo provoca, si la hay. */
  dentroDe?: ClienteDeEscritura
}

export class DatosDeEventoInvalidos extends Error {
  constructor(
    readonly evento: string,
    readonly detalle: string,
  ) {
    super(`Los datos del evento «${evento}» no cumplen su esquema: ${detalle}`)
    this.name = 'DatosDeEventoInvalidos'
  }
}

/** El trabajo que reparte un evento a un observador. */
export const TRABAJO_DE_REPARTO = 'core.dispatchEvent'

export async function emitir<Datos>(
  definicion: DefinicionDeEvento<Datos>,
  entrada: EntradaDeEvento<Datos>,
): Promise<number> {
  const validacion = definicion.datos.safeParse(entrada.datos)
  if (!validacion.success) {
    throw new DatosDeEventoInvalidos(definicion.nombre, validacion.error.message)
  }

  const { id } = await insertar(
    {
      eventName: definicion.nombre,
      component: definicion.componente,
      actorId: entrada.actorId ?? null,
      relatedUserId: entrada.relatedUserId ?? null,
      contextId: entrada.contextId ?? null,
      courseId: entrada.courseId ?? null,
      objectType: entrada.objeto?.tipo ?? null,
      objectId: entrada.objeto?.id ?? null,
      payload: validacion.data as never,
      ip: entrada.ip ?? null,
    },
    entrada.dentroDe,
  )

  // Si el evento nace dentro de una transacción, encolar aquí sería encolar
  // trabajo sobre algo que todavía puede deshacerse. En ese caso se deja sin
  // repartir y lo recoge la reposición: tarda más, pero no reparte mentiras.
  if (!entrada.dentroDe) await repartirAhora(id, definicion.nombre)

  return id
}

/** Encola un trabajo por observador y marca el evento como repartido. */
async function repartirAhora(eventLogId: number, nombreDelEvento: string): Promise<void> {
  const observadores = observadoresDe(nombreDelEvento)

  await Promise.all(
    observadores.map((observador) =>
      encolar({
        cola: 'eventos',
        nombre: TRABAJO_DE_REPARTO,
        datos: { eventLogId, observador: observador.id },
        // Un evento se reparte una vez a cada observador. Si el mismo par
        // vuelve a encolarse estando pendiente, es un duplicado.
        claveUnica: `evento:${eventLogId}:${observador.id}`,
      }),
    ),
  )

  // Un evento sin observadores está repartido en cuanto se escribe: no hay
  // nadie a quien dárselo. Marcarlo evita que la reposición lo mire cada vez.
  await marcarRepartido(eventLogId)
}

/**
 * Ejecuta un observador sobre un evento. Esto corre **en el worker**.
 *
 * Un fallo aquí se propaga a propósito: BullMQ lo reintentará con retroceso
 * exponencial y, agotados los intentos, lo dejará en la cola de fallidos.
 * Tragarse el error dejaría el trabajo marcado como cumplido y el fallo
 * invisible, que es lo contrario de lo que pide REQ-080.
 */
export async function repartirA(eventLogId: number, observadorId: string): Promise<void> {
  const observador = observadorPorId(observadorId)
  if (!observador) {
    // El observador ya no existe: su módulo se desactivó entre el encolado y
    // ahora. No es un fallo, es que ya no hay nada que hacer.
    return
  }

  const fila = await porId(eventLogId)
  if (!fila) return

  const evento: EventoEmitido<never> = {
    id: fila.id,
    nombre: fila.eventName,
    componente: fila.component,
    actorId: fila.actorId,
    relatedUserId: fila.relatedUserId,
    contextId: fila.contextId,
    courseId: fila.courseId,
    objeto:
      fila.objectType && fila.objectId !== null
        ? { tipo: fila.objectType, id: fila.objectId }
        : null,
    datos: fila.payload as never,
    ocurridoEn: fila.occurredAt,
  }

  await observador.manejar(evento)
}

/**
 * Repone los eventos que se quedaron sin repartir.
 *
 * Los hay por dos motivos legítimos: nacieron dentro de una transacción, o
 * Redis no estaba cuando se encoló. En ambos casos el evento está en
 * Postgres y lo único que falta es el trabajo.
 *
 * El margen de un minuto evita coger eventos recién nacidos cuyos trabajos se
 * están encolando ahora mismo, que se repartirían dos veces.
 */
export async function reponerSinRepartir(limite = 500, margenMs = 60_000): Promise<number> {
  const pendientes = await sinRepartir(new Date(Date.now() - margenMs), limite)
  for (const fila of pendientes) await repartirAhora(fila.id, fila.eventName)
  return pendientes.length
}
