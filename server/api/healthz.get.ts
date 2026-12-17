/**
 * ¿Está vivo el proceso? No comprueba dependencias a propósito: si Postgres
 * se cae, el orquestador no debe reiniciar el contenedor web.
 * REQ-907.
 */
export default defineEventHandler(() => ({
  status: 'ok' as const,
  uptime: Math.round(process.uptime()),
}))
