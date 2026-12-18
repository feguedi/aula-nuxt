import type { Prisma } from '@prisma/client'
import { usePrisma } from '../utils/prisma'

/**
 * El almacén del registro (REQ-081).
 *
 * Acepta un cliente de transacción en el alta porque el evento debe nacer
 * **dentro** de la transacción que lo causa. Si se escribiera después, un
 * fallo entre medias dejaría un registro que afirma algo que nunca pasó; y
 * registrar lo que no pasó es peor que no registrar.
 */

export type ClienteDeEscritura = Prisma.TransactionClient | ReturnType<typeof usePrisma>

export interface EntradaDeRegistro {
  eventName: string
  component: string
  actorId: number | null
  relatedUserId: number | null
  contextId: number | null
  courseId: number | null
  objectType: string | null
  objectId: number | null
  payload: Prisma.InputJsonValue
  ip: string | null
}

export interface FiltroDelVisor {
  courseId?: number | undefined
  actorId?: number | undefined
  eventName?: string | undefined
  desde?: Date | undefined
  hasta?: Date | undefined
  /** Paginación por cursor: devuelve los anteriores a este id. */
  anteriorA?: number | undefined
  limite?: number | undefined
}

export async function insertar(
  entrada: EntradaDeRegistro,
  cliente: ClienteDeEscritura = usePrisma(),
): Promise<{ id: number; occurredAt: Date }> {
  const fila = await cliente.eventLog.create({
    data: entrada,
    select: { id: true, occurredAt: true },
  })
  return fila
}

export async function porId(id: number) {
  return usePrisma().eventLog.findUnique({ where: { id } })
}

export async function marcarRepartido(id: number): Promise<void> {
  await usePrisma().eventLog.update({
    where: { id },
    data: { dispatchedAt: new Date() },
  })
}

/**
 * Eventos que se quedaron sin repartir.
 *
 * `anterioresA` existe para no coger eventos que acaban de nacer y cuyos
 * trabajos están siendo encolados ahora mismo: se repartirían dos veces.
 */
export async function sinRepartir(anterioresA: Date, limite: number) {
  return usePrisma().eventLog.findMany({
    where: { dispatchedAt: null, occurredAt: { lt: anterioresA } },
    orderBy: { occurredAt: 'asc' },
    take: limite,
  })
}

/** La consulta del visor (REQ-081): curso, persona, fecha y tipo. */
export async function consultar(filtro: FiltroDelVisor) {
  const { limite = 50 } = filtro

  const where: Prisma.EventLogWhereInput = {}
  if (filtro.courseId !== undefined) where.courseId = filtro.courseId
  if (filtro.actorId !== undefined) where.actorId = filtro.actorId
  if (filtro.eventName !== undefined) where.eventName = filtro.eventName
  if (filtro.desde !== undefined || filtro.hasta !== undefined) {
    const rango: Prisma.DateTimeFilter = {}
    if (filtro.desde !== undefined) rango.gte = filtro.desde
    if (filtro.hasta !== undefined) rango.lte = filtro.hasta
    where.occurredAt = rango
  }
  if (filtro.anteriorA !== undefined) where.id = { lt: filtro.anteriorA }

  return usePrisma().eventLog.findMany({
    where,
    orderBy: { id: 'desc' },
    take: Math.min(limite, 500),
  })
}

/**
 * Retención (REQ-081). Borra en tandas, no de una vez.
 *
 * Un `DELETE` sobre millones de filas toma bloqueos y mantiene una
 * transacción abierta el tiempo que tarde, con lo que el registro deja de
 * aceptar escrituras justo mientras se limpia. En tandas, cada una es corta
 * y entre tanda y tanda el resto del sistema respira.
 */
export async function purgar(anterioresA: Date, tanda = 1000): Promise<number> {
  const prisma = usePrisma()
  let borrados = 0
  for (;;) {
    const lote = await prisma.eventLog.findMany({
      where: { occurredAt: { lt: anterioresA } },
      select: { id: true },
      take: tanda,
    })
    if (lote.length === 0) break
    const { count } = await prisma.eventLog.deleteMany({
      where: { id: { in: lote.map((f) => f.id) } },
    })
    borrados += count
    if (lote.length < tanda) break
  }
  return borrados
}
