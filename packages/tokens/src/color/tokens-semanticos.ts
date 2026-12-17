/**
 * Nivel 2 del color: los tokens semánticos.
 *
 * Un componente nunca nombra un primitivo (`azul-claro-600`): nombra un papel
 * (`enlace`, `accion-primaria-fondo`). Cambiar de tema reasigna estos tokens y
 * nada más. La estructura del nombre sigue la convención de Carbon —grupo
 * primero (`fondo`, `texto`, `borde`, `icono`), papel después, estado de
 * interacción al final— con los nombres en español, como exige la regla 10 de
 * `AGENTS.md`.
 *
 * La asignación sale del análisis de `docs/02-architecture/contraste-paleta.md`
 * y la vigila `contrast.test.ts`: cada par declarado en `paresDeclarados` tiene
 * que seguir cumpliendo su umbral.
 */

import type { Primitivo } from './palette.js'
import type { Uso } from './contrast.js'

export type Tema = 'claro' | 'oscuro'

export interface TokenSemantico {
  /** Para qué sirve, en una línea. */
  readonly descripcion: string
  readonly claro: Primitivo
  readonly oscuro: Primitivo
}

export const tokensSemanticos = {
  // ── Fondos y capas ────────────────────────────────────────────────────────
  fondo: {
    descripcion: 'Fondo de la página. La capa de más abajo.',
    claro: 'blanco',
    oscuro: 'gris-950',
  },
  superficie: {
    descripcion: 'Capa elevada sobre el fondo: tarjetas, paneles, menús.',
    claro: 'gris-100',
    oscuro: 'gris-900',
  },
  campo: {
    descripcion: 'Fondo de los campos de formulario sobre una superficie.',
    claro: 'gris-200',
    oscuro: 'gris-800',
  },
  'fondo-inverso': {
    descripcion: 'Fondo de los elementos que invierten el tema: avisos flotantes, globos.',
    claro: 'gris-950',
    oscuro: 'gris-100',
  },

  // ── Texto ─────────────────────────────────────────────────────────────────
  'texto-primario': {
    descripcion: 'Texto de lectura y títulos.',
    claro: 'gris-950',
    oscuro: 'gris-100',
  },
  'texto-secundario': {
    descripcion: 'Etiquetas, texto de ayuda, metadatos.',
    claro: 'gris-700',
    oscuro: 'gris-400',
  },
  'texto-inverso': {
    descripcion: 'Texto sobre `fondo-inverso`.',
    claro: 'gris-100',
    oscuro: 'gris-950',
  },
  'texto-de-marca': {
    descripcion: 'Texto en naranja institucional: destacados y titulares de marca.',
    claro: 'naranja-claro-700',
    oscuro: 'naranja-oscuro-300',
  },
  'texto-deshabilitado': {
    descripcion:
      'Texto de un control inactivo. WCAG 2.1 exime del contraste a los componentes deshabilitados (1.4.3 y 1.4.11), por eso no se declara ningún par para él.',
    claro: 'gris-400',
    oscuro: 'gris-600',
  },

  // ── Enlaces ───────────────────────────────────────────────────────────────
  enlace: {
    descripcion: 'Enlace dentro de un texto o suelto.',
    claro: 'azul-claro-700',
    oscuro: 'azul-oscuro-300',
  },

  // ── Bordes ────────────────────────────────────────────────────────────────
  'borde-sutil': {
    descripcion:
      'Divisores y reglas decorativas. No transmite información: queda fuera de 1.4.11 y por eso no tiene par declarado.',
    claro: 'gris-300',
    oscuro: 'gris-800',
  },
  'borde-fuerte': {
    descripcion: 'Borde que delimita una zona y sí debe verse.',
    claro: 'gris-600',
    oscuro: 'gris-500',
  },
  'borde-interactivo': {
    descripcion: 'Borde de un control que se puede usar: campo, casilla, interruptor.',
    claro: 'gris-600',
    oscuro: 'gris-500',
  },

  // ── Iconos ────────────────────────────────────────────────────────────────
  'icono-primario': {
    descripcion: 'Icono que acompaña al texto primario o actúa por sí solo.',
    claro: 'gris-950',
    oscuro: 'gris-100',
  },
  'icono-secundario': {
    descripcion: 'Icono de apoyo, al nivel del texto secundario.',
    claro: 'gris-700',
    oscuro: 'gris-400',
  },

  // ── Acción primaria (naranja institucional) ───────────────────────────────
  'accion-primaria-fondo': {
    descripcion: 'Relleno del botón principal. Es el anclaje de marca, sin retocar.',
    claro: 'naranja-claro-500',
    oscuro: 'naranja-oscuro-500',
  },
  'accion-primaria-texto': {
    descripcion: 'Texto e iconos sobre el relleno del botón principal.',
    claro: 'gris-950',
    oscuro: 'gris-950',
  },
  'accion-primaria-borde': {
    descripcion:
      'Borde obligatorio del botón principal: el relleno de marca no llega por sí solo a 3:1 contra el fondo de la página.',
    claro: 'naranja-claro-700',
    oscuro: 'naranja-oscuro-300',
  },
  'accion-primaria-fondo-hover': {
    descripcion: 'Relleno del botón principal bajo el puntero.',
    claro: 'naranja-claro-400',
    oscuro: 'naranja-oscuro-400',
  },
  'accion-primaria-fondo-activo': {
    descripcion: 'Relleno del botón principal mientras se pulsa.',
    claro: 'naranja-claro-300',
    oscuro: 'naranja-oscuro-300',
  },

  // ── Acción secundaria (azul institucional) ────────────────────────────────
  'accion-secundaria-fondo': {
    descripcion: 'Relleno del botón secundario.',
    claro: 'azul-claro-600',
    oscuro: 'azul-oscuro-600',
  },
  'accion-secundaria-texto': {
    descripcion: 'Texto e iconos sobre el relleno del botón secundario.',
    claro: 'blanco',
    oscuro: 'blanco',
  },
  'accion-secundaria-fondo-hover': {
    descripcion: 'Relleno del botón secundario bajo el puntero.',
    claro: 'azul-claro-700',
    oscuro: 'azul-oscuro-700',
  },
  'accion-secundaria-fondo-activo': {
    descripcion: 'Relleno del botón secundario mientras se pulsa.',
    claro: 'azul-claro-800',
    oscuro: 'azul-oscuro-800',
  },

  // ── Foco ──────────────────────────────────────────────────────────────────
  foco: {
    descripcion: 'Anillo de foco de teclado. Es lo único que marca dónde está el usuario.',
    claro: 'azul-claro-600',
    oscuro: 'blanco',
  },
  'foco-interno': {
    descripcion:
      'Anillo interior, para que el foco se vea también dentro de un relleno de marca. Es oscuro en los dos temas: los rellenos de acción son claros en ambos, y un anillo blanco sobre el naranja institucional se queda en 2.80:1.',
    claro: 'gris-950',
    oscuro: 'gris-950',
  },
} as const satisfies Record<string, TokenSemantico>

export type NombreToken = keyof typeof tokensSemanticos

/** Resuelve un token semántico a su primitivo en el tema indicado. */
export function primitivoDe(token: NombreToken, tema: Tema): Primitivo {
  return tokensSemanticos[token][tema]
}

/**
 * Un par primer plano / fondo que el sistema declara válido.
 *
 * Declararlo aquí es un compromiso: `contrast.test.ts` falla si deja de
 * cumplir su umbral, en cualquiera de los dos temas.
 */
export interface ParDeclarado {
  readonly primerPlano: NombreToken
  readonly fondo: NombreToken
  readonly uso: Uso
  /** Si el par solo se declara en un tema, porque en el otro no llega. */
  readonly soloTema?: Tema
  readonly nota?: string
}

const CAPAS = ['fondo', 'superficie', 'campo'] as const

/** Los mismos tokens de texto e icono, sobre las tres capas. */
function sobreLasTresCapas(primerPlano: NombreToken, uso: Uso): ParDeclarado[] {
  return CAPAS.map((fondo) => ({ primerPlano, fondo, uso }))
}

export const paresDeclarados: readonly ParDeclarado[] = [
  // Texto e iconos sobre cualquiera de las tres capas.
  ...sobreLasTresCapas('texto-primario', 'textoNormal'),
  ...sobreLasTresCapas('texto-secundario', 'textoNormal'),
  ...sobreLasTresCapas('texto-de-marca', 'textoNormal'),
  ...sobreLasTresCapas('enlace', 'textoNormal'),
  ...sobreLasTresCapas('icono-primario', 'noTextual'),
  ...sobreLasTresCapas('icono-secundario', 'noTextual'),

  // Bordes que sí transmiten información.
  ...sobreLasTresCapas('borde-fuerte', 'noTextual'),
  ...sobreLasTresCapas('borde-interactivo', 'noTextual'),

  // Foco: tiene que verse sobre cualquier capa y también sobre los rellenos
  // de marca, donde el anillo interior hace el trabajo.
  ...sobreLasTresCapas('foco', 'noTextual'),
  { primerPlano: 'foco-interno', fondo: 'accion-primaria-fondo', uso: 'noTextual' },
  { primerPlano: 'foco-interno', fondo: 'accion-secundaria-fondo', uso: 'noTextual' },

  // Texto invertido.
  { primerPlano: 'texto-inverso', fondo: 'fondo-inverso', uso: 'textoNormal' },

  // Acción primaria: texto sobre el relleno, en los tres estados.
  { primerPlano: 'accion-primaria-texto', fondo: 'accion-primaria-fondo', uso: 'textoNormal' },
  {
    primerPlano: 'accion-primaria-texto',
    fondo: 'accion-primaria-fondo-hover',
    uso: 'textoNormal',
  },
  {
    primerPlano: 'accion-primaria-texto',
    fondo: 'accion-primaria-fondo-activo',
    uso: 'textoNormal',
  },
  // El límite del botón principal lo garantiza su borde, no su relleno.
  ...CAPAS.map((fondo): ParDeclarado => ({
    primerPlano: 'accion-primaria-borde',
    fondo,
    uso: 'noTextual',
    nota: 'El relleno de marca no llega a 3:1 contra todas las capas; el borde sí.',
  })),

  // Acción secundaria: texto sobre el relleno, en los tres estados.
  { primerPlano: 'accion-secundaria-texto', fondo: 'accion-secundaria-fondo', uso: 'textoNormal' },
  {
    primerPlano: 'accion-secundaria-texto',
    fondo: 'accion-secundaria-fondo-hover',
    uso: 'textoNormal',
  },
  {
    primerPlano: 'accion-secundaria-texto',
    fondo: 'accion-secundaria-fondo-activo',
    uso: 'textoNormal',
  },
  // Su relleno sí delimita el control, pero no sobre un campo en tema oscuro.
  { primerPlano: 'accion-secundaria-fondo', fondo: 'fondo', uso: 'noTextual' },
  { primerPlano: 'accion-secundaria-fondo', fondo: 'superficie', uso: 'noTextual' },
  {
    primerPlano: 'accion-secundaria-fondo',
    fondo: 'campo',
    uso: 'noTextual',
    soloTema: 'claro',
    nota: 'En tema oscuro da 2.31:1 sobre `campo`: ahí el botón secundario necesita borde.',
  },
]
