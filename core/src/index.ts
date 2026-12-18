/**
 * Contrato público del núcleo.
 *
 * Esto es lo único que un módulo puede importar del núcleo. Todo lo que
 * aparezca aquí se vuelve contrato: quitarlo o cambiar su forma rompe a
 * todos los módulos a la vez. Ver ADR-0006.
 *
 * Se llena en la fase 2 (T-013 a T-017). Añadir algo sube la minor de esta
 * versión; quitar o cambiar la forma de algo sube la mayor.
 */

/** Versión del contrato que el núcleo ofrece a los módulos. */
export const CORE_CONTRACT_VERSION = '0.4.0' as const

export type { Brand } from './brand'
export { brand } from './brand'

// Contextos (T-013) — REQ-010, ADR-0008
export type { NivelDeContexto } from './context/levels'
export {
  NIVELES_DE_CONTEXTO,
  admiteCapacidadDeNivel,
  admitePadre,
  esNivelDeContexto,
  esNivelRaiz,
  padresPermitidos,
  rangoDeNivel,
} from './context/levels'
export {
  esDescendiente,
  esRutaValida,
  idsDeLaRuta,
  idsDeLosAncestros,
  patronDeSubarbol,
  profundidadDeLaRuta,
  rutaHija,
  rutaRaiz,
} from './context/path'

// Permisos (T-014) — REQ-011 … REQ-014, ADR-0008
export type { ValorDePermiso } from './permissions/values'
export {
  EXPLICACION_DEL_VALOR,
  NOMBRE_DEL_VALOR,
  POR_DEFECTO,
  VALORES_DE_PERMISO,
  esValorDePermiso,
} from './permissions/values'
export type { Aportacion, Decision } from './permissions/resolve'
export { explicar, permite, resolver } from './permissions/resolve'

// Eventos (T-015) — REQ-080, ADR-0016
export type { DatosDe, DefinicionDeEvento } from './events/catalog'
export {
  EventoMalDefinido,
  FORMA_DEL_NOMBRE,
  definirEvento,
  prefijoDelComponente,
} from './events/catalog'

// Calendario de tareas (T-015) — REQ-082, ADR-0003
export {
  ExpresionInvalida,
  ZONA,
  esExpresionValida,
  proximaEjecucion,
  proximasEjecuciones,
} from './schedule/cron'
