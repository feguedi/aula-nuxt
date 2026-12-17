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
export const CORE_CONTRACT_VERSION = '0.2.0' as const

export type { Brand } from './brand'
export { brand } from './brand'

// Contextos (T-013) — REQ-010, ADR-0008
export type { NivelDeContexto } from './context/levels'
export {
  NIVELES_DE_CONTEXTO,
  admitePadre,
  esNivelDeContexto,
  esNivelRaiz,
  padresPermitidos,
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
