import type { NivelDeContexto } from '@aula/core'
import {
  admitePadre,
  esDescendiente,
  esNivelRaiz,
  idsDeLosAncestros,
  padresPermitidos,
} from '@aula/core'
import type { Contexto } from '../repositories/context.repository'
import { contextRepository } from '../repositories/context.repository'
import { invalidarPermisos } from '../utils/permission-cache'
import { CONTEXTO_BORRADO, CONTEXTO_CREADO, CONTEXTO_MOVIDO } from '../events/declarations'
import { emitir } from './event.service'

/**
 * La jerarquía de contextos.
 *
 * Es la pieza sobre la que se apoya todo lo demás: los permisos se resuelven
 * recorriendo esta jerarquía (T-014) y los archivos viven colgados de ella
 * (T-016). Por eso aquí se protege con más celo de lo que parece justificar
 * una tabla de seis columnas: una ruta mal escrita no da un error, da acceso.
 *
 * T-013 · REQ-010 · ADR-0008
 */

/** Error de dominio de la jerarquía. Lo traduce a HTTP quien llame. */
export class ContextoError extends Error {
  constructor(
    message: string,
    readonly codigo:
      'jerarquia-invalida' | 'no-encontrado' | 'ciclo' | 'raiz-inamovible' | 'ya-existe',
  ) {
    super(message)
    this.name = 'ContextoError'
  }
}

/** El contexto de sistema no representa ninguna fila. Usa esta instancia. */
const INSTANCIA_DEL_SISTEMA = 0

export interface EntradaDeContexto {
  readonly level: NivelDeContexto
  readonly instanceId: number
  readonly parentId: number
}

/**
 * Devuelve el contexto de sistema, creándolo la primera vez.
 *
 * Es idempotente a propósito: lo llaman el sembrado, las pruebas y el
 * arranque, y los tres tienen que poder llamarlo sin preguntarse quién fue
 * primero.
 */
export async function asegurarContextoDeSistema(): Promise<Contexto> {
  const existente = await contextRepository.porInstancia('SYSTEM', INSTANCIA_DEL_SISTEMA)
  if (existente) return existente
  return contextRepository.insertar({
    level: 'SYSTEM',
    instanceId: INSTANCIA_DEL_SISTEMA,
    padre: null,
  })
}

/**
 * Crea el contexto de una entidad: un curso, una categoría, una actividad.
 *
 * Quien llama dice de qué cuelga; la ruta la escribe esta función. No hay
 * forma de pasar una ruta desde fuera, y es deliberado.
 */
export async function crearContexto(entrada: EntradaDeContexto): Promise<Contexto> {
  if (esNivelRaiz(entrada.level)) {
    throw new ContextoError(
      `Un contexto de nivel ${entrada.level} es la raíz y no cuelga de ningún otro.`,
      'jerarquia-invalida',
    )
  }

  const padre = await contextRepository.porId(entrada.parentId)
  if (!padre) {
    throw new ContextoError(`No existe el contexto padre ${entrada.parentId}.`, 'no-encontrado')
  }

  exigirJerarquiaValida(entrada.level, padre.level)

  const yaExiste = await contextRepository.porInstancia(entrada.level, entrada.instanceId)
  if (yaExiste) {
    throw new ContextoError(
      `Ya hay un contexto de nivel ${entrada.level} para la instancia ${entrada.instanceId}.`,
      'ya-existe',
    )
  }

  const creado = await contextRepository.insertar({
    level: entrada.level,
    instanceId: entrada.instanceId,
    padre,
  })

  // `actorId` va en nulo porque todavía no hay sesión: la persona que actúa
  // llega con T-020. No se inventa un cero ni un «sistema»: nulo quiere
  // decir «no consta», que es exactamente la verdad hoy.
  await emitir(CONTEXTO_CREADO, {
    contextId: creado.id,
    datos: {
      nivel: creado.level,
      instanceId: creado.instanceId,
      parentId: creado.parentId,
    },
  })

  return creado
}

/**
 * Mueve un contexto y arrastra su subárbol.
 *
 * Mover un curso de categoría cambia quién tiene permisos sobre él, porque
 * los permisos se heredan por la ruta. De ahí que esto no sea un `UPDATE` de
 * una columna: hay que recalcular las rutas de todo lo que cuelga, y hay que
 * hacerlo en una transacción, porque un árbol a medio recalcular concede
 * permisos que nadie otorgó.
 */
export async function moverContexto(id: number, nuevoPadreId: number): Promise<Contexto> {
  const contexto = await contextRepository.porId(id)
  if (!contexto) throw new ContextoError(`No existe el contexto ${id}.`, 'no-encontrado')

  if (esNivelRaiz(contexto.level)) {
    throw new ContextoError('El contexto de sistema no se mueve.', 'raiz-inamovible')
  }

  if (nuevoPadreId === id) {
    throw new ContextoError('Un contexto no puede colgar de sí mismo.', 'ciclo')
  }

  const nuevoPadre = await contextRepository.porId(nuevoPadreId)
  if (!nuevoPadre) {
    throw new ContextoError(`No existe el contexto padre ${nuevoPadreId}.`, 'no-encontrado')
  }

  exigirJerarquiaValida(contexto.level, nuevoPadre.level)

  // Mover una rama dentro de sí misma dejaría un ciclo y un trozo de árbol
  // sin raíz. Se comprueba con las rutas, que ya tienen la respuesta.
  if (esDescendiente(nuevoPadre.path, contexto.path) || nuevoPadre.path === contexto.path) {
    throw new ContextoError(
      'No se puede mover un contexto dentro de su propia descendencia.',
      'ciclo',
    )
  }

  if (contexto.parentId === nuevoPadreId) return contexto

  const rutaNueva = `${nuevoPadre.path}${contexto.id}/`
  await contextRepository.recolocarSubarbol({
    id: contexto.id,
    rutaVieja: contexto.path,
    rutaNueva,
    desplazamiento: nuevoPadre.depth + 1 - contexto.depth,
    nuevoPadreId,
  })

  // Mover una rama cambia quién hereda qué. La caché de permisos deja de
  // valer para todo el mundo, no solo para quien estaba en esa rama.
  await invalidarPermisos()

  const movido = await contextRepository.porId(id)
  if (!movido) throw new ContextoError(`No existe el contexto ${id}.`, 'no-encontrado')

  await emitir(CONTEXTO_MOVIDO, {
    contextId: movido.id,
    datos: {
      rutaVieja: contexto.path,
      rutaNueva: movido.path,
      descendientes: await contextRepository.contarDescendientes(movido.path),
    },
  })

  return movido
}

/**
 * Borra un contexto, su descendencia y todo lo que cuelgue de ella.
 *
 * El borrado en cascada lo hace la clave ajena, no un recorrido en
 * JavaScript. Es una decisión consciente: si la cascada vive en el esquema,
 * no hay forma de dejar asignaciones de rol huérfanas apuntando a un
 * contexto que ya no existe, ni siquiera desde una consulta a mano.
 */
export async function borrarContexto(id: number): Promise<void> {
  const contexto = await contextRepository.porId(id)
  if (!contexto) throw new ContextoError(`No existe el contexto ${id}.`, 'no-encontrado')
  if (esNivelRaiz(contexto.level)) {
    throw new ContextoError('El contexto de sistema no se borra.', 'raiz-inamovible')
  }
  // Se cuenta antes de borrar: después ya no hay a quién contar.
  const descendientes = await contextRepository.contarDescendientes(contexto.path)

  await contextRepository.borrar(id)
  // Con el contexto se van sus asignaciones y anulaciones, por cascada.
  await invalidarPermisos()

  // El evento se emite **después** del borrado y sobrevive a él: el registro
  // no tiene clave ajena al contexto justamente para que el rastro de que
  // algo se borró no se borre con ello.
  await emitir(CONTEXTO_BORRADO, {
    contextId: contexto.id,
    datos: {
      nivel: contexto.level,
      instanceId: contexto.instanceId,
      descendientes,
    },
  })
}

/**
 * Los ancestros de un contexto, de la raíz hacia abajo y sin incluirlo.
 *
 * Una sola consulta: los identificadores ya están en la ruta. Esta es la
 * función que hace barata la resolución de permisos de T-014.
 */
export async function ancestrosDe(id: number): Promise<Contexto[]> {
  const contexto = await contextRepository.porId(id)
  if (!contexto) throw new ContextoError(`No existe el contexto ${id}.`, 'no-encontrado')

  const ids = idsDeLosAncestros(contexto.path)
  const ancestros = await contextRepository.porIds(ids)
  const porId = new Map(ancestros.map((c) => [c.id, c]))
  return ids.flatMap((idAncestro) => {
    const encontrado = porId.get(idAncestro)
    return encontrado ? [encontrado] : []
  })
}

/** La ruta completa: los ancestros y el propio contexto, en orden. */
export async function rutaDeContexto(id: number): Promise<Contexto[]> {
  const contexto = await contextRepository.porId(id)
  if (!contexto) throw new ContextoError(`No existe el contexto ${id}.`, 'no-encontrado')
  const ancestros = await ancestrosDe(id)
  return [...ancestros, contexto]
}

/** El contexto de una entidad concreta, si ya tiene uno. */
export async function contextoDe(
  level: NivelDeContexto,
  instanceId: number,
): Promise<Contexto | null> {
  return contextRepository.porInstancia(level, instanceId)
}

function exigirJerarquiaValida(hijo: NivelDeContexto, padre: NivelDeContexto): void {
  if (admitePadre(hijo, padre)) return
  const permitidos = padresPermitidos(hijo).join(', ')
  throw new ContextoError(
    `Un contexto de nivel ${hijo} no puede colgar de uno de nivel ${padre}. Solo de: ${permitidos}.`,
    'jerarquia-invalida',
  )
}
