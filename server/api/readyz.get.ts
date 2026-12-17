import { checkPostgres, checkRedis } from '../utils/dependencies'

/**
 * ¿Puede atender tráfico? Aquí sí se comprueban las dependencias.
 * Devuelve 503 si alguna falla, para que el balanceador deje de enviarle.
 * REQ-907.
 */
export default defineEventHandler(async (event) => {
  const [postgres, redis] = await Promise.all([checkPostgres(), checkRedis()])
  const listo = postgres.ok && redis.ok

  if (!listo) {
    setResponseStatus(event, 503)
  }

  return {
    status: listo ? ('ok' as const) : ('degraded' as const),
    checks: { postgres, redis },
  }
})
