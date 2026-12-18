import type { DefinicionDeEvento } from '@aula/core'

/**
 * El registro de observadores (REQ-080).
 *
 * Es un mapa en memoria del proceso, y eso merece una nota porque D-01 avisa
 * justo de esto: en Node, el estado de módulo se comparte entre todas las
 * peticiones. Aquí es correcto porque **no contiene datos de nadie**: solo
 * qué función atiende a qué evento, que es lo mismo para todo el mundo y se
 * llena una vez al arrancar.
 *
 * Que sea por proceso tiene una consecuencia real: el proceso web y el worker
 * tienen cada uno el suyo. El que importa es el del worker, porque es quien
 * ejecuta de verdad a los observadores; el del web solo se usa para saber
 * **cuántos** trabajos hay que encolar al emitir.
 */

/** Un evento tal como quedó registrado, con sus datos ya tipados. */
export interface EventoEmitido<Datos> {
  readonly id: number
  readonly nombre: string
  readonly componente: string
  readonly actorId: number | null
  readonly relatedUserId: number | null
  readonly contextId: number | null
  readonly courseId: number | null
  readonly objeto: { tipo: string; id: number } | null
  readonly datos: Datos
  readonly ocurridoEn: Date
}

export interface Observador {
  /** `mod_assign.alBorrarModulo`. Único, y es la identidad del trabajo. */
  readonly id: string
  readonly componente: string
  readonly evento: string
  readonly manejar: (evento: EventoEmitido<never>) => Promise<void>
}

export class ObservadorDuplicado extends Error {
  constructor(id: string) {
    super(`Ya hay un observador registrado con el identificador «${id}».`)
    this.name = 'ObservadorDuplicado'
  }
}

const porEvento = new Map<string, Observador[]>()
const porId = new Map<string, Observador>()

/**
 * Registra un observador.
 *
 * El identificador no se genera: lo pone quien registra. Es a propósito.
 * Ese identificador viaja dentro del trabajo encolado y sobrevive a un
 * reinicio; si se generara al vuelo, los trabajos pendientes de un despliegue
 * anterior apuntarían a observadores que ya no se llaman igual.
 */
export function observar<Datos>(
  definicion: DefinicionDeEvento<Datos>,
  observador: {
    id: string
    componente: string
    manejar: (evento: EventoEmitido<Datos>) => Promise<void>
  },
): void {
  if (porId.has(observador.id)) throw new ObservadorDuplicado(observador.id)

  const registrado: Observador = {
    id: observador.id,
    componente: observador.componente,
    evento: definicion.nombre,
    manejar: observador.manejar as Observador['manejar'],
  }

  porId.set(registrado.id, registrado)
  porEvento.set(definicion.nombre, [...(porEvento.get(definicion.nombre) ?? []), registrado])
}

export function observadoresDe(evento: string): readonly Observador[] {
  return porEvento.get(evento) ?? []
}

export function observadorPorId(id: string): Observador | undefined {
  return porId.get(id)
}

/**
 * Retira los observadores de un componente. Lo usa la desactivación de un
 * módulo (REQ-088): «un módulo desactivado no registra observadores».
 */
export function olvidarObservadoresDe(componente: string): void {
  for (const [id, observador] of porId) {
    if (observador.componente === componente) porId.delete(id)
  }
  for (const [evento, lista] of porEvento) {
    const quedan = lista.filter((o) => o.componente !== componente)
    if (quedan.length === 0) porEvento.delete(evento)
    else porEvento.set(evento, quedan)
  }
}

/** Solo para las pruebas: deja el registro como recién arrancado. */
export function vaciarObservadores(): void {
  porEvento.clear()
  porId.clear()
}
