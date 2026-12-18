import type { AdhocStatus, Prisma } from '@prisma/client'
import { usePrisma } from '../utils/prisma'

/**
 * El rastro en Postgres de lo encolado (REQ-083, ADR-0011).
 *
 * Esta tabla no sustituye a la cola: Redis sigue siendo quien reparte el
 * trabajo. Es el papel que demuestra que el trabajo se pidió, para poder
 * reponerlo si Redis se pierde.
 */

export interface TrabajoAnotable {
  queue: string
  jobName: string
  uniqueKey: string | null
  payload: Prisma.InputJsonValue
  maxAttempts?: number | undefined
  runAfter?: Date | undefined
}

/** Lo que devuelve `anotar` cuando la clave de unicidad ya estaba pendiente. */
export const YA_PENDIENTE = Symbol('ya-pendiente')

/**
 * Anota un trabajo. Si su clave de unicidad ya está pendiente, no lo duplica.
 *
 * La unicidad la impone un índice parcial de Postgres, no una consulta
 * previa. Mirar antes de insertar es una carrera: entre el `SELECT` y el
 * `INSERT` cabe otra réplica. Aquí se intenta insertar y se interpreta el
 * choque, que es la única forma de que dos procesos no se cuelen a la vez.
 */
export async function anotar(
  trabajo: TrabajoAnotable,
): Promise<{ id: number } | typeof YA_PENDIENTE> {
  const data: Prisma.AdhocTaskCreateInput = {
    queue: trabajo.queue,
    jobName: trabajo.jobName,
    uniqueKey: trabajo.uniqueKey,
    payload: trabajo.payload,
  }
  if (trabajo.maxAttempts !== undefined) data.maxAttempts = trabajo.maxAttempts
  if (trabajo.runAfter !== undefined) data.runAfter = trabajo.runAfter

  try {
    return await usePrisma().adhocTask.create({ data, select: { id: true } })
  } catch (error) {
    if (esChoqueDeUnicidad(error)) return YA_PENDIENTE
    throw error
  }
}

function esChoqueDeUnicidad(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code: unknown }).code === 'P2002'
  )
}

export async function marcarEstado(
  id: number,
  status: AdhocStatus,
  datos: { attempts?: number; lastError?: string | null } = {},
): Promise<void> {
  // Se arma el objeto a trozos en lugar de pasar `undefined`: con
  // `exactOptionalPropertyTypes`, «no toques este campo» y «ponlo a
  // undefined» dejan de ser lo mismo, y aquí queremos lo primero.
  const data: { status: AdhocStatus; attempts?: number; lastError?: string | null } = { status }
  if (datos.attempts !== undefined) data.attempts = datos.attempts
  if (datos.lastError !== undefined) data.lastError = datos.lastError?.slice(0, 1000) ?? null

  await usePrisma().adhocTask.update({ where: { id }, data })
}

export async function porId(id: number) {
  return usePrisma().adhocTask.findUnique({ where: { id } })
}

/** Trabajos que siguen pendientes pasado un tiempo: candidatos a reponer. */
export async function pendientesDesdeAntesDe(momento: Date, limite: number) {
  return usePrisma().adhocTask.findMany({
    where: { status: 'QUEUED', createdAt: { lt: momento } },
    orderBy: { createdAt: 'asc' },
    take: limite,
  })
}

/** Para el visor de administración y las alarmas de cola. */
export async function recuento(): Promise<Record<AdhocStatus, number>> {
  const filas = await usePrisma().adhocTask.groupBy({ by: ['status'], _count: { _all: true } })
  const vacio = { QUEUED: 0, RUNNING: 0, DONE: 0, FAILED: 0 } satisfies Record<AdhocStatus, number>
  for (const fila of filas) vacio[fila.status] = fila._count._all
  return vacio
}

/** Limpia los trabajos cumplidos viejos. La tabla no es un archivo histórico. */
export async function purgarCumplidos(anterioresA: Date): Promise<number> {
  const { count } = await usePrisma().adhocTask.deleteMany({
    where: { status: 'DONE', updatedAt: { lt: anterioresA } },
  })
  return count
}
