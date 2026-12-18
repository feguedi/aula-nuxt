/**
 * Los cuatro valores de una capacidad, y lo que significan.
 *
 * REQ-012 · ADR-0008
 */

export const VALORES_DE_PERMISO = ['NOT_SET', 'ALLOW', 'PREVENT', 'PROHIBIT'] as const

export type ValorDePermiso = (typeof VALORES_DE_PERMISO)[number]

/** El valor de todo lo que nadie ha definido. */
export const POR_DEFECTO: ValorDePermiso = 'NOT_SET'

export function esValorDePermiso(valor: string): valor is ValorDePermiso {
  return (VALORES_DE_PERMISO as readonly string[]).includes(valor)
}

/**
 * Cómo se llama cada valor en la interfaz de administración.
 *
 * Están aquí y no en un catálogo de cadenas porque son parte del modelo:
 * quien administra tiene que entender qué está eligiendo, y «No definido» no
 * es lo mismo que «Impedir» por más que los dos acaben denegando.
 */
export const NOMBRE_DEL_VALOR: Readonly<Record<ValorDePermiso, string>> = {
  NOT_SET: 'No definido',
  ALLOW: 'Permitir',
  PREVENT: 'Impedir',
  PROHIBIT: 'Prohibir',
}

/**
 * La diferencia entre `PREVENT` y `PROHIBIT`, que es la que más se confunde.
 *
 * `PREVENT` deniega **aquí**, y algo definido más abajo todavía puede
 * conceder. `PROHIBIT` deniega y cierra la puerta: no hay anulación en
 * ningún nivel inferior que lo revierta. Por eso `PROHIBIT` es la única
 * herramienta para decir «esta persona no, en ningún sitio», y por eso
 * conviene que se use poco.
 */
export const EXPLICACION_DEL_VALOR: Readonly<Record<ValorDePermiso, string>> = {
  NOT_SET: 'No dice nada. Si nadie más lo define, el resultado es denegar.',
  ALLOW: 'Concede, salvo que algo más específico lo impida.',
  PREVENT: 'Deniega aquí. Algo definido más abajo puede volver a conceder.',
  PROHIBIT: 'Deniega de forma definitiva. Nada por debajo lo revierte.',
}
