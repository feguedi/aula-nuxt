import { fakeCan, type FakeRole } from '../utils/fake-access'
import { smokeRepository, type SmokeNote } from '../repositories/smoke.repository'

/**
 * TEMPORAL — T-012. Se borra al terminar la fase 2.
 *
 * Lo único que este servicio demuestra es el patrón obligatorio: la
 * autorización se comprueba **aquí**, no en el controlador, para que ningún
 * otro llamador la pueda saltar (regla 4 de AGENTS.md).
 */

export class ForbiddenError extends Error {
  readonly capability: string

  constructor(capability: string) {
    super(`Falta la capacidad ${capability}`)
    this.name = 'ForbiddenError'
    this.capability = capability
  }
}

export const smokeService = {
  async listNotes(rol: FakeRole): Promise<SmokeNote[]> {
    if (!fakeCan(rol, 'smoke/note:view')) {
      throw new ForbiddenError('smoke/note:view')
    }
    return smokeRepository.list()
  },
}
