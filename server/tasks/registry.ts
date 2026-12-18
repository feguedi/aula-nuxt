import { esExpresionValida } from '@aula/core'

/**
 * Qué sabe hacer este proceso: tareas con calendario y manejadores de cola.
 *
 * Igual que el registro de observadores, es un mapa en memoria sin datos de
 * nadie (D-01). Se llena al arrancar y no cambia salvo cuando se activa o
 * desactiva un módulo.
 */

export type ManejadorDeTrabajo = (datos: unknown) => Promise<void>

export interface DeclaracionDeTarea {
  readonly componente: string
  readonly nombre: string
  /** Expresión de cinco campos, en UTC. */
  readonly calendario: string
  readonly descripcion: string
  readonly ejecutar: () => Promise<void>
  /**
   * Cuánto se espera, como mucho, que tarde. Fija la caducidad del cerrojo.
   *
   * No es un tiempo límite: nadie corta la tarea a la mitad. Es cuánto tiempo
   * se le reserva en exclusiva; mientras corre, el cerrojo se va renovando.
   * Sirve para que, si el proceso muere, otra réplica pueda retomarla pronto
   * en vez de esperar un plazo fijo pensado para la tarea más lenta.
   */
  readonly duracionEsperadaMs?: number
}

export class TareaMalDeclarada extends Error {
  constructor(mensaje: string) {
    super(mensaje)
    this.name = 'TareaMalDeclarada'
  }
}

const tareas = new Map<string, DeclaracionDeTarea>()
const trabajos = new Map<string, ManejadorDeTrabajo>()

/** `core.purgeEventLog`: la identidad de una tarea y la clave de su cerrojo. */
export function claveDeTarea(componente: string, nombre: string): string {
  return `${componente}.${nombre}`
}

export function registrarTarea(declaracion: DeclaracionDeTarea): void {
  if (!esExpresionValida(declaracion.calendario)) {
    throw new TareaMalDeclarada(
      `La tarea «${claveDeTarea(declaracion.componente, declaracion.nombre)}» tiene un calendario que no se puede interpretar: «${declaracion.calendario}».`,
    )
  }
  tareas.set(claveDeTarea(declaracion.componente, declaracion.nombre), declaracion)
}

export function tareaDeclarada(componente: string, nombre: string): DeclaracionDeTarea | undefined {
  return tareas.get(claveDeTarea(componente, nombre))
}

export function tareasDeclaradas(): readonly DeclaracionDeTarea[] {
  return [...tareas.values()]
}

export function olvidarTareasDeclaradasDe(componente: string): void {
  for (const [clave, tarea] of tareas) {
    if (tarea.componente === componente) tareas.delete(clave)
  }
}

export function registrarTrabajo(nombre: string, manejador: ManejadorDeTrabajo): void {
  trabajos.set(nombre, manejador)
}

export function manejadorDeTrabajo(nombre: string): ManejadorDeTrabajo | undefined {
  return trabajos.get(nombre)
}

/** Solo para las pruebas. */
export function vaciarRegistro(): void {
  tareas.clear()
  trabajos.clear()
}
