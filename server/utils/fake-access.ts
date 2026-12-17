/**
 * TEMPORAL — comprobación de permisos de mentira (T-012).
 *
 * El motor de verdad llega en T-014, con contextos, roles, capacidades y los
 * cuatro valores. Esto existe únicamente para demostrar que la autorización
 * puede vivir en la capa de servicio antes de que ese motor exista.
 * **Se borra al terminar la fase 2.**
 */

export type FakeRole = 'guest' | 'student' | 'teacher'

const CAPACIDADES_POR_ROL: Readonly<Record<FakeRole, readonly string[]>> = {
  guest: [],
  student: [],
  teacher: ['smoke/note:view'],
}

export const ROLES_CONOCIDOS: readonly FakeRole[] = ['guest', 'student', 'teacher']

export function isFakeRole(valor: string): valor is FakeRole {
  return (ROLES_CONOCIDOS as readonly string[]).includes(valor)
}

export function fakeCan(rol: FakeRole, capacidad: string): boolean {
  return CAPACIDADES_POR_ROL[rol].includes(capacidad)
}
