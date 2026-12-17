/**
 * Razón de contraste según WCAG 2.1, definición 'contrast ratio'
 * (https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio) y luminancia relativa
 * (https://www.w3.org/TR/WCAG21/#dfn-relative-luminance).
 *
 * No hay nada aquí que dependa del proyecto: entran dos colores opacos y
 * sale un número. Quien decide qué número basta es `umbrales.ts`.
 */

import type { Hex } from './palette.js'

/** Los tres umbrales de REQ-900, que son los de WCAG 2.1 nivel AA. */
export const UMBRALES = {
  /** 1.4.3 — texto normal, por debajo de 24 px (o 19 px en negrita). */
  textoNormal: 4.5,
  /** 1.4.3 — texto grande, 24 px o más (19 px o más en negrita). */
  textoGrande: 3,
  /** 1.4.11 — controles, bordes de control, iconos informativos y foco. */
  noTextual: 3,
} as const

export type Uso = keyof typeof UMBRALES

export interface Canales {
  readonly r: number
  readonly g: number
  readonly b: number
}

const HEX_VALIDO = /^#[0-9a-fA-F]{6}$/

/** Descompone `#rrggbb` en tres enteros de 0 a 255. */
export function aCanales(hex: Hex): Canales {
  if (!HEX_VALIDO.test(hex)) {
    throw new Error(`No es un color de seis dígitos: ${hex}`)
  }
  return {
    r: Number.parseInt(hex.slice(1, 3), 16),
    g: Number.parseInt(hex.slice(3, 5), 16),
    b: Number.parseInt(hex.slice(5, 7), 16),
  }
}

/** Linealiza un canal de 0..255 a 0..1, según la fórmula de WCAG 2.1. */
function linealizar(canal: number): number {
  const c = canal / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

/** Luminancia relativa, de 0 (negro) a 1 (blanco). */
export function luminanciaRelativa(hex: Hex): number {
  const { r, g, b } = aCanales(hex)
  return 0.2126 * linealizar(r) + 0.7152 * linealizar(g) + 0.0722 * linealizar(b)
}

/**
 * Razón de contraste entre dos colores opacos, de 1 a 21.
 * Es simétrica: el orden de los argumentos no cambia el resultado.
 */
export function razonDeContraste(a: Hex, b: Hex): number {
  const la = luminanciaRelativa(a)
  const lb = luminanciaRelativa(b)
  const claro = Math.max(la, lb)
  const oscuro = Math.min(la, lb)
  return (claro + 0.05) / (oscuro + 0.05)
}

/**
 * La razón redondeada a dos decimales **hacia abajo**, que es como se
 * publica en el documento. Truncar y no redondear evita que un 4.497 se
 * presente como «4.50» y parezca que cumple cuando no cumple.
 */
export function razonPublicada(a: Hex, b: Hex): number {
  return Math.floor(razonDeContraste(a, b) * 100) / 100
}

/** ¿El par llega al umbral de ese uso? */
export function cumple(a: Hex, b: Hex, uso: Uso): boolean {
  return razonDeContraste(a, b) >= UMBRALES[uso]
}
