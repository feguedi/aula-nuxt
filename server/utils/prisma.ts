import { PrismaClient } from '@prisma/client'
import type { Prisma } from '@prisma/client'

/**
 * Cliente de Prisma del proceso.
 *
 * D-01 de `diferencias-php-node.md`: el proceso de Node vive entre peticiones,
 * así que el pool se crea una vez y se comparte. Esto es estado compartido
 * **a propósito** y sin datos de nadie: es la excepción, no la regla.
 *
 * Emite las consultas como **eventos** en lugar de imprimirlas. Eso cuesta
 * nada cuando nadie escucha y abre dos cosas que hacen falta: la
 * observabilidad de la fase 8, y que una prueba pueda **contar** las
 * consultas de una operación. Un comentario que diga «esto es una sola
 * consulta» envejece mal; una prueba que las cuenta, no.
 */
const CONFIGURACION = {
  log: [{ emit: 'event', level: 'query' }],
} satisfies Prisma.PrismaClientOptions

export type ClientePrisma = PrismaClient<typeof CONFIGURACION>

let cliente: ClientePrisma | undefined

export function usePrisma(): ClientePrisma {
  cliente ??= new PrismaClient(CONFIGURACION)
  return cliente
}
