/**
 * Contrato público del núcleo.
 *
 * Esto es lo único que un módulo puede importar del núcleo. Todo lo que
 * aparezca aquí se vuelve contrato: quitarlo o cambiar su forma rompe a
 * todos los módulos a la vez. Ver ADR-0006.
 *
 * Se llena en la fase 2 (T-013 a T-017).
 */

/** Versión del contrato que el núcleo ofrece a los módulos. */
export const CORE_CONTRACT_VERSION = '0.1.0' as const

export type { Brand } from './brand'
export { brand } from './brand'
