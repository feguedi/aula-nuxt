import { initEnv, EnvironmentError } from '../utils/env'

/**
 * Primer plugin que corre. Valida el entorno antes de que nada lo use.
 * Si falla, el proceso no sigue: un arranque a medias es peor que ninguno.
 */
export default defineNitroPlugin(() => {
  try {
    const entorno = initEnv()
    console.info(`Entorno válido (NODE_ENV=${entorno.NODE_ENV}).`)
  } catch (error) {
    if (error instanceof EnvironmentError) {
      console.error(error.message)
      process.exit(1)
    }
    throw error
  }
})
