import type { Aportacion, ValorDePermiso } from '@aula/core'
import { admiteCapacidadDeNivel, explicar, resolver } from '@aula/core'
import { permissionRepository } from '../repositories/permission.repository'
import { contextRepository } from '../repositories/context.repository'
import type { Contexto } from '../repositories/context.repository'
import { usePrisma } from '../utils/prisma'
import { escribirCache, invalidarPermisos, leerCache } from '../utils/permission-cache'
import { CAPACIDAD_ANULADA, ROL_ASIGNADO, ROL_RETIRADO } from '../events/declarations'
import { emitir } from './event.service'

/**
 * `can(persona, capacidad, contexto)`.
 *
 * La función más importante del sistema. Todo lo que alguien puede hacer
 * pasa por aquí, y vive **en la capa de servicio**, no en el controlador ni
 * en la interfaz: la regla 4 de `AGENTS.md` y ADR-0008. La interfaz solo
 * oculta lo que el servidor ya denegó.
 *
 * T-014 · REQ-011 … REQ-014 · ADR-0008 · Riesgo R-005
 */

export class PermisoError extends Error {
  constructor(
    message: string,
    readonly codigo:
      | 'contexto-no-encontrado'
      | 'capacidad-no-encontrada'
      | 'rol-no-encontrado'
      | 'nivel-no-asignable'
      | 'nivel-demasiado-alto'
      | 'escalada-de-privilegios'
      | 'sin-permiso-para-anular'
      | 'sin-permiso-para-asignar',
  ) {
    super(message)
    this.name = 'PermisoError'
  }
}

/** La capacidad que hace falta para tocar anulaciones. Se declara en T-014. */
export const CAPACIDAD_PARA_ANULAR = 'core/role:override'
/** La capacidad que hace falta para asignar roles. */
export const CAPACIDAD_PARA_ASIGNAR = 'core/role:assign'

/**
 * ¿Puede esta persona hacer esto aquí?
 *
 * Para una sola comprobación. Si la página va a hacer varias, usa
 * `puedeVarias`: cuesta lo mismo que esta.
 */
export async function puede(
  userId: number,
  capacidad: string,
  contextId: number,
): Promise<boolean> {
  const decisiones = await puedeVarias(userId, [capacidad], contextId)
  return decisiones.get(capacidad) ?? false
}

/**
 * Varias capacidades a la vez, en **una sola consulta**.
 *
 * Este es el camino normal, no la optimización. Una página de curso
 * pregunta «¿puedo editar?, ¿puedo calificar?, ¿puedo ver las entregas?…»
 * y las cincuenta respuestas salen del mismo viaje a la base de datos.
 */
export async function puedeVarias(
  userId: number,
  capacidades: readonly string[],
  contextId: number,
): Promise<Map<string, boolean>> {
  if (capacidades.length === 0) return new Map()

  const pedidas = [...new Set(capacidades)]
  const decisiones = await leerCache(userId, contextId, pedidas)
  const faltan = pedidas.filter((c) => !decisiones.has(c))
  if (faltan.length === 0) return decisiones

  const contexto = await contextRepository.porId(contextId)
  if (!contexto) {
    throw new PermisoError(`No existe el contexto ${contextId}.`, 'contexto-no-encontrado')
  }

  const resueltas = await resolverContraLaBase(userId, faltan, contexto)
  for (const [capacidad, permitido] of resueltas) decisiones.set(capacidad, permitido)
  await escribirCache(userId, contextId, resueltas)
  return decisiones
}

/**
 * Por qué sí o por qué no.
 *
 * No pasa por la caché: quien pregunta esto quiere la verdad de ahora
 * mismo y está dispuesto a pagar la consulta. Es la base de REQ-016.
 */
export async function porQue(
  userId: number,
  capacidad: string,
  contextId: number,
): Promise<{ decision: 'permitido' | 'denegado'; motivo: string }> {
  const contexto = await contextRepository.porId(contextId)
  if (!contexto) {
    throw new PermisoError(`No existe el contexto ${contextId}.`, 'contexto-no-encontrado')
  }
  const filas = await permissionRepository.aportaciones({
    userId,
    rutaDelContexto: contexto.path,
    capacidades: [capacidad],
  })
  return explicar(filas.map(({ profundidad, valor }) => ({ profundidad, valor })))
}

async function resolverContraLaBase(
  userId: number,
  capacidades: readonly string[],
  contexto: Contexto,
): Promise<Map<string, boolean>> {
  const filas = await permissionRepository.aportaciones({
    userId,
    rutaDelContexto: contexto.path,
    capacidades,
  })

  const porCapacidad = new Map<string, Aportacion[]>()
  for (const capacidad of capacidades) porCapacidad.set(capacidad, [])
  for (const fila of filas) {
    porCapacidad.get(fila.capability)?.push({ profundidad: fila.profundidad, valor: fila.valor })
  }

  const decisiones = new Map<string, boolean>()
  for (const [capacidad, aportaciones] of porCapacidad) {
    decisiones.set(capacidad, resolver(aportaciones) === 'permitido')
  }
  return decisiones
}

// ---------------------------------------------------------------------------
// Escritura: asignar roles y anular capacidades
// ---------------------------------------------------------------------------

/**
 * Asigna un rol a una persona en un contexto.
 *
 * `quienAsigna` es la persona que realiza la acción, y se comprueba que
 * pueda: la autorización no es cosa de la pantalla de administración.
 */
export async function asignarRol(entrada: {
  quienAsigna: number
  userId: number
  roleId: number
  contextId: number
}): Promise<void> {
  const contexto = await contextRepository.porId(entrada.contextId)
  if (!contexto) {
    throw new PermisoError(`No existe el contexto ${entrada.contextId}.`, 'contexto-no-encontrado')
  }

  const rol = await usePrisma().role.findUnique({
    where: { id: entrada.roleId },
    select: { id: true, shortname: true, assignableAt: true },
  })
  if (!rol) throw new PermisoError(`No existe el rol ${entrada.roleId}.`, 'rol-no-encontrado')

  // REQ-013: un rol solo se asigna en los niveles que tiene permitidos.
  if (!rol.assignableAt.includes(contexto.level)) {
    throw new PermisoError(
      `El rol ${rol.shortname} no se puede asignar en un contexto de nivel ${contexto.level}.`,
      'nivel-no-asignable',
    )
  }

  if (!(await puede(entrada.quienAsigna, CAPACIDAD_PARA_ASIGNAR, entrada.contextId))) {
    throw new PermisoError(
      `Quien asigna no tiene ${CAPACIDAD_PARA_ASIGNAR} en este contexto.`,
      'sin-permiso-para-asignar',
    )
  }

  await usePrisma().roleAssignment.upsert({
    where: {
      userId_roleId_contextId: {
        userId: entrada.userId,
        roleId: entrada.roleId,
        contextId: entrada.contextId,
      },
    },
    create: { userId: entrada.userId, roleId: entrada.roleId, contextId: entrada.contextId },
    update: {},
  })
  await invalidarPermisos()

  // Aquí sí se sabe quién actúa: `quienAsigna` ya viene en la entrada porque
  // hizo falta para comprobar su permiso. Repartir roles es de lo primero
  // que mira una auditoría, así que el evento lleva actor y destinatario.
  await emitir(ROL_ASIGNADO, {
    actorId: entrada.quienAsigna,
    relatedUserId: entrada.userId,
    contextId: entrada.contextId,
    objeto: { tipo: 'role', id: entrada.roleId },
    datos: { roleId: rol.id, rol: rol.shortname },
  })
}

/** Quita un rol. Invalida la caché igual que asignarlo. */
export async function quitarRol(entrada: {
  quienAsigna: number
  userId: number
  roleId: number
  contextId: number
}): Promise<void> {
  if (!(await puede(entrada.quienAsigna, CAPACIDAD_PARA_ASIGNAR, entrada.contextId))) {
    throw new PermisoError(
      `Quien asigna no tiene ${CAPACIDAD_PARA_ASIGNAR} en este contexto.`,
      'sin-permiso-para-asignar',
    )
  }
  const { count } = await usePrisma().roleAssignment.deleteMany({
    where: { userId: entrada.userId, roleId: entrada.roleId, contextId: entrada.contextId },
  })
  await invalidarPermisos()

  // Si no había nada que quitar, no ha pasado nada que registrar. Un evento
  // por cada intento sin efecto convertiría el registro en ruido.
  if (count === 0) return

  const rol = await usePrisma().role.findUnique({
    where: { id: entrada.roleId },
    select: { shortname: true },
  })
  await emitir(ROL_RETIRADO, {
    actorId: entrada.quienAsigna,
    relatedUserId: entrada.userId,
    contextId: entrada.contextId,
    objeto: { tipo: 'role', id: entrada.roleId },
    datos: { roleId: entrada.roleId, rol: rol?.shortname ?? String(entrada.roleId) },
  })
}

/**
 * Crea o cambia una anulación: «este rol, aquí, vale esto».
 *
 * ## Prevención de escalada
 *
 * Nadie puede **conceder por anulación una capacidad que no posee**. Es el
 * criterio de REQ-014 y es la defensa contra el ataque obvio: a quien se le
 * da permiso para ajustar permisos en su curso, podría darse a sí mismo
 * —vía el rol de estudiante, o cualquier otro— una capacidad que la
 * institución nunca le dio.
 *
 * La comprobación es deliberadamente asimétrica:
 *
 * - **`ALLOW` exige poseer la capacidad** en ese mismo contexto. Si no la
 *   tienes, no la repartes.
 * - **`PREVENT`, `PROHIBIT` y `NOT_SET` no la exigen.** Quitar un permiso
 *   no escala privilegios: deja a los demás con menos, nunca a ti con más.
 *
 * Esa asimetría es intencionada y conviene no «arreglarla»: pedir la
 * capacidad también para denegar impediría a quien administra un curso
 * cerrar algo que él mismo no usa, que es una operación perfectamente
 * legítima.
 */
export async function anular(entrada: {
  quienAnula: number
  roleId: number
  capacidad: string
  contextId: number
  valor: ValorDePermiso
}): Promise<void> {
  const contexto = await contextRepository.porId(entrada.contextId)
  if (!contexto) {
    throw new PermisoError(`No existe el contexto ${entrada.contextId}.`, 'contexto-no-encontrado')
  }

  const capacidad = await usePrisma().capability.findUnique({
    where: { name: entrada.capacidad },
    select: { id: true, name: true, minLevel: true },
  })
  if (!capacidad) {
    throw new PermisoError(
      `No existe la capacidad ${entrada.capacidad}.`,
      'capacidad-no-encontrada',
    )
  }

  // REQ-011: una capacidad no se anula por encima de su nivel mínimo.
  // `mod/assign:submit` en el sistema no significa nada.
  if (!admiteCapacidadDeNivel(contexto.level, capacidad.minLevel)) {
    throw new PermisoError(
      `La capacidad ${capacidad.name} no se puede definir en un contexto de nivel ${contexto.level}: su nivel mínimo es ${capacidad.minLevel}.`,
      'nivel-demasiado-alto',
    )
  }

  const rol = await permissionRepository.rolPorId(entrada.roleId)
  if (!rol) throw new PermisoError(`No existe el rol ${entrada.roleId}.`, 'rol-no-encontrado')

  // Quien anula necesita poder anular aquí. Sin esto, cualquiera que llegue
  // al servicio reparte permisos.
  if (!(await puede(entrada.quienAnula, CAPACIDAD_PARA_ANULAR, entrada.contextId))) {
    throw new PermisoError(
      `Quien anula no tiene ${CAPACIDAD_PARA_ANULAR} en este contexto.`,
      'sin-permiso-para-anular',
    )
  }

  // Y, si va a conceder, necesita tener él mismo lo que concede.
  if (entrada.valor === 'ALLOW') {
    if (!(await puede(entrada.quienAnula, entrada.capacidad, entrada.contextId))) {
      throw new PermisoError(
        `No se puede conceder «${entrada.capacidad}» por anulación: quien anula no la tiene en este contexto.`,
        'escalada-de-privilegios',
      )
    }
  }

  await usePrisma().roleOverride.upsert({
    where: {
      roleId_capabilityId_contextId: {
        roleId: entrada.roleId,
        capabilityId: capacidad.id,
        contextId: entrada.contextId,
      },
    },
    create: {
      roleId: entrada.roleId,
      capabilityId: capacidad.id,
      contextId: entrada.contextId,
      value: entrada.valor,
    },
    update: { value: entrada.valor },
  })
  await invalidarPermisos()

  await emitir(CAPACIDAD_ANULADA, {
    actorId: entrada.quienAnula,
    contextId: entrada.contextId,
    objeto: { tipo: 'capability', id: capacidad.id },
    datos: { roleId: entrada.roleId, capacidad: entrada.capacidad, valor: entrada.valor },
  })
}

/**
 * Mover o borrar un contexto también cambia quién puede qué, porque los
 * permisos se heredan por la ruta. Lo llama el servicio de contextos.
 */
export async function invalidarPorCambioDeJerarquia(): Promise<void> {
  await invalidarPermisos()
}
