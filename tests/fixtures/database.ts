import { execSync } from 'node:child_process'
import { PrismaClient } from '@prisma/client'

/**
 * Base de datos real para las pruebas de API.
 *
 * Simular Prisma prueba el simulacro (ver `docs/04-testing/estrategia.md`).
 * Aquí se aplica el esquema sobre la base de datos efímera y se devuelve un
 * cliente. La base la levanta `docker compose up -d db` y se elimina al
 * cerrar la tarea; no hay CI alojado que la ponga (ADR-0014).
 */
export function applySchema(): void {
  execSync('pnpm exec prisma migrate deploy', {
    stdio: 'pipe',
    env: { ...process.env },
  })
}

export function testPrisma(): PrismaClient {
  return new PrismaClient()
}
