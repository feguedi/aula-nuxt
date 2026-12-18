import { z } from 'zod'

/**
 * Validación del entorno.
 *
 * Regla 5 de AGENTS.md: toda entrada externa se valida en el límite, y las
 * variables de entorno son entrada externa. Se validan **una sola vez al
 * arrancar**; si falta una obligatoria el proceso no levanta y dice cuál.
 *
 * REQ-907.
 */

const urlPostgres = z
  .string()
  .min(1)
  .refine((valor) => valor.startsWith('postgres://') || valor.startsWith('postgresql://'), {
    message: 'debe ser una URL de PostgreSQL (postgres:// o postgresql://)',
  })

const urlRedis = z
  .string()
  .min(1)
  .refine((valor) => valor.startsWith('redis://') || valor.startsWith('rediss://'), {
    message: 'debe ser una URL de Redis (redis:// o rediss://)',
  })

const listaDeDominios = z
  .string()
  .min(1)
  .transform((valor) =>
    valor
      .split(',')
      .map((dominio) => dominio.trim().toLowerCase())
      .filter((dominio) => dominio.length > 0),
  )
  .refine((dominios) => dominios.length > 0, {
    message: 'debe contener al menos un dominio',
  })

const booleano = z
  .enum(['true', 'false'])
  .transform((valor) => valor === 'true')
  .optional()

const esquema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal']).default('info'),

  DATABASE_URL: urlPostgres,
  REDIS_URL: urlRedis,
  APP_URL: z.string().url(),

  // Más corto no firma nada que merezca la pena firmar.
  SESSION_SECRET: z.string().min(32, { message: 'debe tener al menos 32 caracteres' }),

  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  AUTH_ALLOWED_DOMAINS: listaDeDominios,
  BOOTSTRAP_ADMIN_EMAIL: z.string().email(),

  SRH_BASE_URL: z.string().url(),
  SRH_TOKEN: z.string().min(1),

  SMTP_URL: z.string().min(1),
  MAIL_FROM: z.string().min(1),

  FILE_STORAGE_DRIVER: z.enum(['local', 's3']).default('local'),
  FILE_STORAGE_PATH: z.string().default('./.data/files'),

  /// Días que se conserva el registro de actividad (REQ-081). Cero significa
  /// conservarlo para siempre: hay obligaciones de auditoría que lo exigen.
  /// Vivirá en la tabla `config` cuando T-091 traiga la administración del
  /// sitio; hasta entonces, una variable de entorno es configuración honesta.
  EVENT_LOG_RETENTION_DAYS: z.coerce.number().int().nonnegative().default(365),

  CLAMAV_HOST: z.string().default('localhost'),
  CLAMAV_PORT: z.coerce.number().int().positive().default(3310),

  // Proveedor de identidad simulado para desarrollo (ADR-0005).
  AUTH_DEV_PROVIDER: booleano,
})

export type Env = Omit<z.infer<typeof esquema>, 'AUTH_DEV_PROVIDER'> & {
  AUTH_DEV_PROVIDER: boolean
}

/** Error de arranque: el entorno no es válido. No se captura, se muere. */
export class EnvironmentError extends Error {
  readonly problemas: readonly string[]

  constructor(problemas: readonly string[]) {
    super(`El entorno no es válido:\n${problemas.map((p) => `  - ${p}`).join('\n')}`)
    this.name = 'EnvironmentError'
    this.problemas = problemas
  }
}

/**
 * Valida un conjunto de variables y devuelve el entorno tipado.
 * Lanza `EnvironmentError` nombrando cada variable que falla.
 */
export function parseEnv(origen: Record<string, string | undefined>): Env {
  const resultado = esquema.safeParse(origen)

  if (!resultado.success) {
    const problemas = resultado.error.issues.map((incidencia) => {
      const variable = incidencia.path.join('.') || '(sin nombre)'
      const falta = incidencia.code === 'invalid_type' && origen[variable] === undefined
      return falta
        ? `${variable}: falta y es obligatoria`
        : `${variable}: ${incidencia.message.toLowerCase()}`
    })
    throw new EnvironmentError(problemas)
  }

  const valor = resultado.data
  const modoDesarrollo = valor.AUTH_DEV_PROVIDER ?? false

  // ADR-0005: el proveedor simulado no existe en producción. Si alguien lo
  // deja encendido en un despliegue real, el proceso no arranca.
  if (modoDesarrollo && valor.NODE_ENV === 'production') {
    throw new EnvironmentError([
      'AUTH_DEV_PROVIDER: no se admite con NODE_ENV=production (ADR-0005)',
    ])
  }

  return { ...valor, AUTH_DEV_PROVIDER: modoDesarrollo }
}

let memoria: Env | undefined

/** El entorno ya validado. Disponible después del arranque. */
export function useEnv(): Env {
  if (!memoria) {
    throw new Error('El entorno no se ha validado todavía: falta el plugin 00.env')
  }
  return memoria
}

/** Valida y memoriza. Lo llama el plugin de arranque, una sola vez. */
export function initEnv(origen: Record<string, string | undefined> = process.env): Env {
  memoria = parseEnv(origen)
  return memoria
}

/** Solo para las pruebas: olvida lo memorizado. */
export function resetEnv(): void {
  memoria = undefined
}
