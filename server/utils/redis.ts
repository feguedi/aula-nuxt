import { Redis } from 'ioredis'
import { useEnv } from './env'

/**
 * Cliente de Redis del proceso.
 *
 * Como el de Prisma, se crea una vez y se comparte: D-01. A diferencia del
 * de Prisma, aquí **sí** hay datos de personas (permisos resueltos, sesiones),
 * así que toda clave lleva el identificador de la persona dentro y nunca se
 * guarda nada sin clave explícita.
 *
 * ADR-0011
 */
let cliente: Redis | undefined

export function useRedis(): Redis {
  cliente ??= new Redis(useEnv().REDIS_URL, {
    maxRetriesPerRequest: 2,
    // Sin esto, ioredis encola las órdenes mientras Redis está caído y las
    // suelta todas de golpe al volver. Para una caché eso es peor que
    // fallar: lo que se quiere es caer rápido y resolver contra Postgres.
    enableOfflineQueue: false,
    lazyConnect: true,
  })
  return cliente
}

/** Cierra el cliente. Solo lo llaman las pruebas y el apagado ordenado. */
export async function cerrarRedis(): Promise<void> {
  if (!cliente) return
  const aCerrar = cliente
  cliente = undefined
  await aCerrar.quit().catch(() => undefined)
}
