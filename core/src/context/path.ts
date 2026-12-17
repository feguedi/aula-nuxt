/**
 * La ruta materializada de un contexto.
 *
 * Forma: los identificadores de todos los ancestros y el propio, entre
 * barras y **terminada en barra**: `/1/4/9/`.
 *
 * La barra final es la pieza que hace que esto funcione. Sin ella,
 * `path LIKE '/1/4/9%'` encontraría `/1/4/90/`, que no es descendiente de
 * `/1/4/9` sino de otra rama. Con ella, el prefijo es inequívoco.
 *
 * Una ruta solo contiene dígitos y barras. Eso importa más de lo que parece:
 * significa que nunca lleva `%` ni `_`, los comodines de `LIKE`, y que no
 * hace falta escaparla al construir el patrón de búsqueda de descendientes.
 *
 * REQ-010 · ADR-0008
 */

const FORMA_DE_RUTA = /^\/(?:[1-9][0-9]*\/)+$/

/** Construye la ruta de un hijo a partir de la de su padre. */
export function rutaHija(rutaDelPadre: string, idDelHijo: number): string {
  return `${rutaDelPadre}${idDelHijo}/`
}

/** La ruta de un contexto raíz. */
export function rutaRaiz(id: number): string {
  return `/${id}/`
}

/** ¿Tiene esta cadena forma de ruta? Pensado para proteger invariantes. */
export function esRutaValida(ruta: string): boolean {
  return FORMA_DE_RUTA.test(ruta)
}

/**
 * Los identificadores de la ruta, de la raíz hacia la hoja, incluido el
 * propio contexto. Para `/1/4/9/` devuelve `[1, 4, 9]`.
 */
export function idsDeLaRuta(ruta: string): number[] {
  return ruta.split('/').filter(Boolean).map(Number)
}

/**
 * Los identificadores de los ancestros, de la raíz hacia abajo, **sin** el
 * propio contexto. Para `/1/4/9/` devuelve `[1, 4]`.
 */
export function idsDeLosAncestros(ruta: string): number[] {
  return idsDeLaRuta(ruta).slice(0, -1)
}

/** La profundidad que corresponde a una ruta. El sistema está a 1. */
export function profundidadDeLaRuta(ruta: string): number {
  return idsDeLaRuta(ruta).length
}

/**
 * ¿Es `candidata` descendiente de `ancestro`?
 *
 * Un contexto **no** es descendiente de sí mismo. Esto se usa para impedir
 * que alguien mueva una categoría dentro de su propia rama, que dejaría un
 * ciclo y un trozo de árbol huérfano.
 */
export function esDescendiente(candidata: string, ancestro: string): boolean {
  return candidata.startsWith(ancestro) && candidata !== ancestro
}

/** El patrón `LIKE` que encuentra un contexto y toda su descendencia. */
export function patronDeSubarbol(ruta: string): string {
  return `${ruta}%`
}
