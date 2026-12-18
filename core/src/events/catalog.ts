import type { z } from 'zod'

/**
 * El catálogo de eventos (REQ-080).
 *
 * Un evento **no es una cadena**: es un valor que se define una vez y se
 * importa. Esa es la decisión de forma de todo este archivo, y conviene
 * entender por qué, porque la alternativa obvia era un registro global de
 * nombres con aumento de módulos (`declare module`).
 *
 * Si los eventos fueran cadenas, `emitir('core.coruse.created', …)` compila
 * perfectamente y falla en producción. Siendo valores, la definición lleva
 * pegado el esquema de sus datos, de modo que quien emite recibe el tipo de
 * `datos` sin declararlo y quien observa recibe el mismo tipo sin repetirlo.
 * Un nombre mal escrito deja de existir como símbolo y no compila.
 *
 * El precio: un módulo que quiera observar un evento del núcleo tiene que
 * importar su definición. Nos parece el lado correcto: ese import es
 * exactamente la dependencia que ya existe en la realidad, y ahora se ve.
 */

/**
 * Forma de un nombre de evento: `componente.objeto.accion`, en minúsculas y
 * separado por puntos, con al menos tres segmentos.
 *
 * Tres segmentos y no dos porque un evento sin objeto («algo pasó en el
 * curso») no se puede filtrar en el visor, y el visor es media razón de ser
 * del registro.
 */
export const FORMA_DEL_NOMBRE = /^[a-z][a-z0-9]*(?:\.[a-z][a-z0-9]*){2,}$/

export interface DefinicionDeEvento<Datos> {
  /** `core.course.created`, `mod.assign.submitted`. */
  readonly nombre: string
  /** Quién lo declara: `core`, `mod_assign`. */
  readonly componente: string
  /** Para el catálogo y para el visor de administración. En español. */
  readonly descripcion: string
  /**
   * Esquema de los datos propios del evento.
   *
   * Se valida **al emitir**, no al leer. Un evento es un dato que se guarda
   * para siempre y que se consulta años después: si entra deformado, el
   * error aparece cuando ya no hay forma de reconstruirlo.
   */
  readonly datos: z.ZodType<Datos>
}

/** El tipo de los datos de una definición, para quien necesite nombrarlo. */
export type DatosDe<D> = D extends DefinicionDeEvento<infer Datos> ? Datos : never

/**
 * Convierte el nombre de un componente en el prefijo que deben llevar sus
 * eventos: `core` → `core.`, `mod_assign` → `mod.assign.`.
 */
export function prefijoDelComponente(componente: string): string {
  return `${componente.replaceAll('_', '.')}.`
}

export class EventoMalDefinido extends Error {
  constructor(mensaje: string) {
    super(mensaje)
    this.name = 'EventoMalDefinido'
  }
}

/**
 * Declara un evento. Falla al cargar el módulo, no al emitirlo.
 *
 * El nombre tiene que empezar por el prefijo de su componente. Así, de un
 * vistazo al registro se sabe quién emitió cada cosa, y un módulo no puede
 * apropiarse del espacio `core.*` ni del de otro módulo.
 */
export function definirEvento<Datos>(
  definicion: DefinicionDeEvento<Datos>,
): DefinicionDeEvento<Datos> {
  const { nombre, componente, descripcion } = definicion

  if (!FORMA_DEL_NOMBRE.test(nombre)) {
    throw new EventoMalDefinido(
      `El nombre de evento «${nombre}» no tiene la forma componente.objeto.accion en minúsculas.`,
    )
  }

  const prefijo = prefijoDelComponente(componente)
  if (!nombre.startsWith(prefijo)) {
    throw new EventoMalDefinido(
      `El evento «${nombre}» lo declara «${componente}», así que su nombre debe empezar por «${prefijo}».`,
    )
  }

  if (descripcion.trim().length === 0) {
    throw new EventoMalDefinido(
      `El evento «${nombre}» no tiene descripción. El visor de administración la muestra: sin ella, nadie sabe qué está viendo.`,
    )
  }

  return definicion
}
