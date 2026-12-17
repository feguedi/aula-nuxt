/**
 * Tipos nominales para los identificadores.
 *
 * Un `CourseId` y un `UserId` son los dos números por debajo, y el compilador
 * los acepta indistintamente si no se marcan. Aquí se marcan: confundirlos
 * deja de compilar. Ver ADR-0007.
 */
declare const marca: unique symbol

export type Brand<T, Nombre extends string> = T & { readonly [marca]: Nombre }

/** Marca un valor ya validado como el tipo nominal correspondiente. */
export function brand<T, Nombre extends string>(valor: T): Brand<T, Nombre> {
  return valor as Brand<T, Nombre>
}
