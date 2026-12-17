import { PrismaClient } from '@prisma/client'

/**
 * Cliente de Prisma del proceso.
 *
 * D-01 de `diferencias-php-node.md`: el proceso de Node vive entre peticiones,
 * así que el pool se crea una vez y se comparte. Esto es estado compartido
 * **a propósito** y sin datos de nadie: es la excepción, no la regla.
 */
let cliente: PrismaClient | undefined

export function usePrisma(): PrismaClient {
  cliente ??= new PrismaClient()
  return cliente
}
