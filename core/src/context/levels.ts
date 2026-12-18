/**
 * Los niveles de la jerarquía de contextos y quién puede colgar de quién.
 *
 * Esto es lógica pura: no toca base de datos, no depende de Prisma y se
 * prueba sin levantar nada. Vive en el núcleo porque un módulo necesita saber
 * en qué nivel puede declarar sus capacidades (REQ-011).
 *
 * REQ-010 · ADR-0008
 */

/** Niveles, de la raíz hacia la hoja. */
export const NIVELES_DE_CONTEXTO = [
  'SYSTEM',
  'CATEGORY',
  'COURSE',
  'MODULE',
  'USER',
  'BLOCK',
] as const

export type NivelDeContexto = (typeof NIVELES_DE_CONTEXTO)[number]

/**
 * Qué nivel puede ser padre de cuál.
 *
 * Se declara al revés de como se suele pensar —por hijo, no por padre—
 * porque la pregunta que se hace el sistema siempre es «¿puedo colgar esto
 * de aquello?», y así se responde con una búsqueda y no con un recorrido.
 *
 * `SYSTEM` tiene la lista vacía: es la raíz y no cuelga de nada.
 */
const PADRES_PERMITIDOS: Readonly<Record<NivelDeContexto, readonly NivelDeContexto[]>> = {
  SYSTEM: [],
  CATEGORY: ['SYSTEM', 'CATEGORY'],
  COURSE: ['CATEGORY'],
  MODULE: ['COURSE'],
  USER: ['SYSTEM'],
  // Un bloque se puede poner en casi cualquier sitio: en el escritorio del
  // sistema, en la portada de una categoría, en un curso o junto a una
  // actividad. No cuelga de otro bloque ni de un contexto de persona.
  BLOCK: ['SYSTEM', 'CATEGORY', 'COURSE', 'MODULE'],
}

export function esNivelDeContexto(valor: string): valor is NivelDeContexto {
  return (NIVELES_DE_CONTEXTO as readonly string[]).includes(valor)
}

/** ¿Puede un contexto de nivel `hijo` colgar de uno de nivel `padre`? */
export function admitePadre(hijo: NivelDeContexto, padre: NivelDeContexto): boolean {
  return PADRES_PERMITIDOS[hijo].includes(padre)
}

/** Los niveles de los que puede colgar un contexto de este nivel. */
export function padresPermitidos(hijo: NivelDeContexto): readonly NivelDeContexto[] {
  return PADRES_PERMITIDOS[hijo]
}

/** El único nivel sin padre. Hay exactamente un contexto de sistema. */
export function esNivelRaiz(nivel: NivelDeContexto): boolean {
  return PADRES_PERMITIDOS[nivel].length === 0
}

/**
 * Cuánto baja cada nivel en la jerarquía.
 *
 * Sirve para una sola cosa, pero importante: decidir si una capacidad se
 * puede anular en un contexto. Una capacidad declarada con nivel mínimo
 * `COURSE` no tiene sentido por encima de un curso —`mod/assign:submit` en
 * el sistema no significa nada— y el servicio lo rechaza.
 *
 * `USER` tiene el mismo rango que `CATEGORY` porque cuelga del sistema, no
 * de una categoría; `BLOCK` tiene el mayor porque puede colgar de cualquier
 * cosa y no quiere ser padre de nada.
 */
const RANGO: Readonly<Record<NivelDeContexto, number>> = {
  SYSTEM: 0,
  CATEGORY: 1,
  USER: 1,
  COURSE: 2,
  MODULE: 3,
  BLOCK: 4,
}

export function rangoDeNivel(nivel: NivelDeContexto): number {
  return RANGO[nivel]
}

/**
 * ¿Tiene sentido definir aquí una capacidad declarada con este nivel mínimo?
 *
 * Sí si el contexto está al mismo nivel o más abajo.
 */
export function admiteCapacidadDeNivel(
  nivelDelContexto: NivelDeContexto,
  nivelMinimo: NivelDeContexto,
): boolean {
  return RANGO[nivelDelContexto] >= RANGO[nivelMinimo]
}
