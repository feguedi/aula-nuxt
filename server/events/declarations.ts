import { z } from 'zod'
import { definirEvento } from '@aula/core'

/**
 * El catálogo de eventos del núcleo (REQ-080).
 *
 * Esta lista es corta a propósito: solo lo que el núcleo **ya hace** hoy.
 * Los eventos de curso, matrícula o entrega los declarará quien construya
 * esas funcionalidades, en su tarea, junto al código que los emite. Declarar
 * ahora cincuenta eventos que nadie emite daría un catálogo bonito y
 * mentiroso.
 */

export const CONTEXTO_CREADO = definirEvento({
  nombre: 'core.context.created',
  componente: 'core',
  descripcion: 'Se creó un contexto en la jerarquía.',
  datos: z.object({
    nivel: z.string(),
    instanceId: z.number().int(),
    parentId: z.number().int().nullable(),
  }),
})

export const CONTEXTO_MOVIDO = definirEvento({
  nombre: 'core.context.moved',
  componente: 'core',
  descripcion: 'Un contexto cambió de padre, y con él toda su descendencia.',
  datos: z.object({
    rutaVieja: z.string(),
    rutaNueva: z.string(),
    descendientes: z.number().int().nonnegative(),
  }),
})

export const CONTEXTO_BORRADO = definirEvento({
  nombre: 'core.context.deleted',
  componente: 'core',
  descripcion: 'Se borró un contexto y, en cascada, todo lo que colgaba de él.',
  datos: z.object({
    nivel: z.string(),
    instanceId: z.number().int(),
    descendientes: z.number().int().nonnegative(),
  }),
})

export const ROL_ASIGNADO = definirEvento({
  nombre: 'core.role.assigned',
  componente: 'core',
  descripcion: 'Se asignó un rol a una persona en un contexto.',
  datos: z.object({
    roleId: z.number().int(),
    rol: z.string(),
  }),
})

export const ROL_RETIRADO = definirEvento({
  nombre: 'core.role.unassigned',
  componente: 'core',
  descripcion: 'Se retiró el rol de una persona en un contexto.',
  datos: z.object({
    roleId: z.number().int(),
    rol: z.string(),
  }),
})

export const CAPACIDAD_ANULADA = definirEvento({
  nombre: 'core.role.overridden',
  componente: 'core',
  descripcion: 'Se cambió el valor de una capacidad para un rol en un contexto concreto.',
  datos: z.object({
    roleId: z.number().int(),
    capacidad: z.string(),
    valor: z.string(),
  }),
})

export const TAREA_FALLIDA = definirEvento({
  nombre: 'core.task.failed',
  componente: 'core',
  descripcion: 'Una tarea programada terminó con error.',
  datos: z.object({
    tarea: z.string(),
    componente: z.string(),
    error: z.string(),
    duracionMs: z.number().int().nonnegative(),
  }),
})

export const OBSERVADOR_FALLIDO = definirEvento({
  nombre: 'core.observer.failed',
  componente: 'core',
  descripcion:
    'Un observador falló al atender un evento. El evento que lo provocó queda en «payload».',
  datos: z.object({
    observador: z.string(),
    eventoOrigen: z.string(),
    eventLogId: z.number().int(),
    error: z.string(),
    intento: z.number().int().positive(),
  }),
})

/** Todo el catálogo del núcleo, para administración y para las pruebas. */
export const EVENTOS_DEL_NUCLEO = [
  CONTEXTO_CREADO,
  CONTEXTO_MOVIDO,
  CONTEXTO_BORRADO,
  ROL_ASIGNADO,
  ROL_RETIRADO,
  CAPACIDAD_ANULADA,
  TAREA_FALLIDA,
  OBSERVADOR_FALLIDO,
] as const
