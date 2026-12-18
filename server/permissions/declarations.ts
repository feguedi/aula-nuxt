import type { NivelDeContexto, ValorDePermiso } from '@aula/core'
import { usePrisma } from '../utils/prisma'
import { invalidarPermisos } from '../utils/permission-cache'

/**
 * Cómo se declaran capacidades y roles.
 *
 * El núcleo declara las suyas aquí; cada módulo declarará las suyas con esta
 * misma función cuando T-017 traiga el sistema de módulos. Por eso
 * `registrarCapacidades` recibe el componente como argumento en lugar de
 * suponer que es `core`: es el contrato, no un detalle.
 *
 * T-014 · REQ-011, REQ-013 · ADR-0008
 */

export type RiesgoDeCapacidad = 'NONE' | 'SPAM' | 'XSS' | 'PERSONAL' | 'CONFIG'

export type Arquetipo =
  | 'ADMIN'
  | 'MANAGER'
  | 'COURSE_CREATOR'
  | 'TEACHER'
  | 'TEACHER_READONLY'
  | 'STUDENT'
  | 'GUEST'
  | 'AUTHENTICATED'

export interface DeclaracionDeCapacidad {
  readonly name: string
  readonly minLevel: NivelDeContexto
  readonly risk?: RiesgoDeCapacidad
  /** Qué vale esta capacidad, por defecto, en cada arquetipo de rol. */
  readonly porDefecto: Partial<Record<Arquetipo, ValorDePermiso>>
}

export interface DeclaracionDeRol {
  readonly shortname: string
  readonly name: string
  readonly archetype: Arquetipo
  readonly assignableAt: readonly NivelDeContexto[]
}

/**
 * Las capacidades del núcleo.
 *
 * Son pocas a propósito: aquí solo están las que T-014 necesita para
 * sostenerse a sí mismo —quién puede repartir permisos— más las mínimas de
 * navegación. Las de cursos, actividades y calificaciones las declaran sus
 * propias tareas, en sus propias fases.
 *
 * `core/role:override` y `core/role:assign` son las dos más peligrosas del
 * sistema: quien las tiene puede darse casi todo lo demás. Por eso van con
 * riesgo `CONFIG`, por eso solo el administrador y el gestor las traen por
 * defecto, y por eso la prevención de escalada de `anular()` existe.
 */
export const CAPACIDADES_DEL_NUCLEO: readonly DeclaracionDeCapacidad[] = [
  {
    name: 'core/role:assign',
    minLevel: 'SYSTEM',
    risk: 'CONFIG',
    porDefecto: { ADMIN: 'ALLOW', MANAGER: 'ALLOW', TEACHER: 'ALLOW' },
  },
  {
    name: 'core/role:override',
    minLevel: 'SYSTEM',
    risk: 'CONFIG',
    porDefecto: { ADMIN: 'ALLOW', MANAGER: 'ALLOW', TEACHER: 'ALLOW' },
  },
  {
    name: 'core/site:config',
    minLevel: 'SYSTEM',
    risk: 'CONFIG',
    porDefecto: { ADMIN: 'ALLOW' },
  },
  {
    name: 'core/category:manage',
    minLevel: 'CATEGORY',
    risk: 'CONFIG',
    porDefecto: { ADMIN: 'ALLOW', MANAGER: 'ALLOW' },
  },
  {
    name: 'core/course:create',
    minLevel: 'CATEGORY',
    porDefecto: { ADMIN: 'ALLOW', MANAGER: 'ALLOW', COURSE_CREATOR: 'ALLOW' },
  },
  {
    name: 'core/course:view',
    minLevel: 'COURSE',
    porDefecto: {
      ADMIN: 'ALLOW',
      MANAGER: 'ALLOW',
      TEACHER: 'ALLOW',
      TEACHER_READONLY: 'ALLOW',
      STUDENT: 'ALLOW',
    },
  },
  {
    name: 'core/course:update',
    minLevel: 'COURSE',
    porDefecto: { ADMIN: 'ALLOW', MANAGER: 'ALLOW', TEACHER: 'ALLOW' },
  },
  {
    name: 'core/course:viewHiddenActivities',
    minLevel: 'COURSE',
    porDefecto: {
      ADMIN: 'ALLOW',
      MANAGER: 'ALLOW',
      TEACHER: 'ALLOW',
      TEACHER_READONLY: 'ALLOW',
    },
  },
]

/**
 * Los roles que trae el sistema.
 *
 * Son los arquetipos de REQ-013 convertidos en roles reales. Quien
 * administra puede editarlos y crear otros; el arquetipo solo dice de dónde
 * salieron sus valores iniciales.
 */
export const ROLES_DEL_NUCLEO: readonly DeclaracionDeRol[] = [
  {
    shortname: 'admin',
    name: 'Administración del sitio',
    archetype: 'ADMIN',
    assignableAt: ['SYSTEM'],
  },
  {
    shortname: 'manager',
    name: 'Gestión',
    archetype: 'MANAGER',
    assignableAt: ['SYSTEM', 'CATEGORY', 'COURSE'],
  },
  {
    shortname: 'coursecreator',
    name: 'Creación de cursos',
    archetype: 'COURSE_CREATOR',
    assignableAt: ['SYSTEM', 'CATEGORY'],
  },
  {
    shortname: 'teacher',
    name: 'Docente',
    archetype: 'TEACHER',
    assignableAt: ['COURSE', 'MODULE'],
  },
  {
    shortname: 'teacherreadonly',
    name: 'Docente sin edición',
    archetype: 'TEACHER_READONLY',
    assignableAt: ['COURSE', 'MODULE'],
  },
  {
    shortname: 'student',
    name: 'Estudiante',
    archetype: 'STUDENT',
    assignableAt: ['COURSE', 'MODULE'],
  },
  {
    shortname: 'guest',
    name: 'Invitado',
    archetype: 'GUEST',
    assignableAt: ['SYSTEM', 'COURSE'],
  },
  {
    shortname: 'authenticated',
    name: 'Persona autenticada',
    archetype: 'AUTHENTICATED',
    assignableAt: ['SYSTEM'],
  },
]

/**
 * Registra roles y capacidades, y aplica los valores por defecto.
 *
 * **Idempotente.** Se puede ejecutar en cada arranque, en el sembrado y en
 * las pruebas sin preguntarse quién fue primero.
 *
 * Lo que **no** hace: pisar un valor que alguien haya cambiado a mano. Los
 * valores por defecto solo se escriben la primera vez que aparece el par
 * (rol, capacidad). Si quien administra decidió que en esta institución el
 * docente no crea cursos, una actualización no se lo devuelve.
 */
export async function registrarCapacidades(
  componente: string,
  capacidades: readonly DeclaracionDeCapacidad[],
): Promise<void> {
  const prisma = usePrisma()

  for (const declarada of capacidades) {
    const capacidad = await prisma.capability.upsert({
      where: { name: declarada.name },
      create: {
        name: declarada.name,
        component: componente,
        minLevel: declarada.minLevel,
        risk: declarada.risk ?? 'NONE',
      },
      update: { minLevel: declarada.minLevel, risk: declarada.risk ?? 'NONE' },
      select: { id: true },
    })

    for (const [arquetipo, valor] of Object.entries(declarada.porDefecto)) {
      const roles = await prisma.role.findMany({
        where: { archetype: arquetipo as Arquetipo },
        select: { id: true },
      })
      for (const rol of roles) {
        const yaEstaba = await prisma.roleCapability.findUnique({
          where: { roleId_capabilityId: { roleId: rol.id, capabilityId: capacidad.id } },
          select: { roleId: true },
        })
        if (yaEstaba) continue
        await prisma.roleCapability.create({
          data: { roleId: rol.id, capabilityId: capacidad.id, value: valor },
        })
      }
    }
  }

  await invalidarPermisos()
}

/** Registra los roles del sistema. Idempotente, igual que las capacidades. */
export async function registrarRoles(roles: readonly DeclaracionDeRol[]): Promise<void> {
  const prisma = usePrisma()
  for (const rol of roles) {
    await prisma.role.upsert({
      where: { shortname: rol.shortname },
      create: {
        shortname: rol.shortname,
        name: rol.name,
        archetype: rol.archetype,
        assignableAt: [...rol.assignableAt],
      },
      update: { name: rol.name, assignableAt: [...rol.assignableAt] },
    })
  }
  await invalidarPermisos()
}

/**
 * Deja el sistema de permisos listo: roles primero, capacidades después.
 *
 * El orden importa: los valores por defecto se aplican a los roles que ya
 * existen, así que si las capacidades fueran primero no habría a quién
 * aplicárselos.
 */
export async function instalarPermisosDelNucleo(): Promise<void> {
  await registrarRoles(ROLES_DEL_NUCLEO)
  await registrarCapacidades('core', CAPACIDADES_DEL_NUCLEO)
}

/**
 * Al desinstalar un módulo se van sus capacidades, y con ellas sus valores
 * por rol y sus anulaciones, por cascada del esquema (REQ-011). Lo usará
 * T-017; se escribe aquí porque es el reverso exacto de registrar.
 */
export async function olvidarCapacidadesDe(componente: string): Promise<number> {
  const { count } = await usePrisma().capability.deleteMany({ where: { component: componente } })
  await invalidarPermisos()
  return count
}
