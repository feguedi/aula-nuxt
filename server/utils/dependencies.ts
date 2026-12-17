import { Client } from 'pg'
import { Redis } from 'ioredis'
import { useEnv } from './env'

/** Resultado de una comprobación de dependencia. */
export interface DependencyCheck {
  readonly ok: boolean
  readonly latencyMs: number
  readonly error?: string
}

const TIEMPO_MAXIMO_MS = 2_000

async function medir(tarea: () => Promise<void>): Promise<DependencyCheck> {
  const inicio = performance.now()
  try {
    await tarea()
    return { ok: true, latencyMs: Math.round(performance.now() - inicio) }
  } catch (error) {
    return {
      ok: false,
      latencyMs: Math.round(performance.now() - inicio),
      error: error instanceof Error ? error.message : 'error desconocido',
    }
  }
}

export function checkPostgres(): Promise<DependencyCheck> {
  return medir(async () => {
    const cliente = new Client({
      connectionString: useEnv().DATABASE_URL,
      connectionTimeoutMillis: TIEMPO_MAXIMO_MS,
    })
    try {
      await cliente.connect()
      await cliente.query('select 1')
    } finally {
      await cliente.end().catch(() => undefined)
    }
  })
}

export function checkRedis(): Promise<DependencyCheck> {
  return medir(async () => {
    const cliente = new Redis(useEnv().REDIS_URL, {
      lazyConnect: true,
      connectTimeout: TIEMPO_MAXIMO_MS,
      maxRetriesPerRequest: 1,
    })
    try {
      await cliente.connect()
      await cliente.ping()
    } finally {
      cliente.disconnect()
    }
  })
}
