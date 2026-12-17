import { z } from 'zod'
import { smokeService, ForbiddenError } from '../../services/smoke.service'
import { ROLES_CONOCIDOS } from '../../utils/fake-access'

/**
 * TEMPORAL — T-012. Se borra al terminar la fase 2.
 *
 * El rol viaja por la consulta porque todavía no hay sesión: eso es T-020.
 * El controlador valida la entrada y traduce el error; no decide permisos.
 */
const consulta = z.object({
  role: z.enum(ROLES_CONOCIDOS as unknown as [string, ...string[]]).default('guest'),
})

export default defineEventHandler(async (event) => {
  const { role } = consulta.parse(getQuery(event))

  try {
    const notes = await smokeService.listNotes(role as (typeof ROLES_CONOCIDOS)[number])
    return { notes }
  } catch (error) {
    if (error instanceof ForbiddenError) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        data: { capability: error.capability },
      })
    }
    throw error
  }
})
