import { describe, expect, it } from 'vitest'
import { EnvironmentError, parseEnv } from '~~/server/utils/env'

/** Un entorno mínimo que sí es válido, del que parten todos los casos. */
function entornoValido(): Record<string, string | undefined> {
  return {
    NODE_ENV: 'development',
    DATABASE_URL: 'postgresql://aula:aula@localhost:5432/aula',
    REDIS_URL: 'redis://localhost:6379',
    APP_URL: 'http://localhost:3000',
    SESSION_SECRET: 'a'.repeat(32),
    GOOGLE_CLIENT_ID: 'id.apps.googleusercontent.com',
    GOOGLE_CLIENT_SECRET: 'secreto',
    AUTH_ALLOWED_DOMAINS: 'mondragonmexico.edu.mx',
    BOOTSTRAP_ADMIN_EMAIL: 'admin@mondragonmexico.edu.mx',
    SRH_BASE_URL: 'https://srh.mondragonmexico.edu.mx',
    SRH_TOKEN: 'clave',
    SMTP_URL: 'smtp://localhost:1025',
    MAIL_FROM: 'Aula <no-reply@mondragonmexico.edu.mx>',
  }
}

/** Devuelve el mismo entorno sin las variables indicadas. */
function sinVariables(
  entorno: Record<string, string | undefined>,
  ...variables: readonly string[]
): Record<string, string | undefined> {
  return Object.fromEntries(Object.entries(entorno).filter(([clave]) => !variables.includes(clave)))
}

describe('parseEnv', () => {
  it('acepta un entorno completo y lo devuelve tipado', () => {
    const entorno = parseEnv(entornoValido())
    expect(entorno.NODE_ENV).toBe('development')
    expect(entorno.CLAMAV_PORT).toBe(3310)
    expect(entorno.FILE_STORAGE_DRIVER).toBe('local')
  })

  it('parte la lista de dominios y la normaliza', () => {
    const entorno = parseEnv({
      ...entornoValido(),
      AUTH_ALLOWED_DOMAINS: ' Mondragonmexico.edu.MX , otro.edu.mx ',
    })
    expect(entorno.AUTH_ALLOWED_DOMAINS).toEqual(['mondragonmexico.edu.mx', 'otro.edu.mx'])
  })

  const obligatorias = [
    'DATABASE_URL',
    'REDIS_URL',
    'APP_URL',
    'SESSION_SECRET',
    'GOOGLE_CLIENT_ID',
    'GOOGLE_CLIENT_SECRET',
    'AUTH_ALLOWED_DOMAINS',
    'BOOTSTRAP_ADMIN_EMAIL',
    'SRH_BASE_URL',
    'SRH_TOKEN',
    'SMTP_URL',
    'MAIL_FROM',
  ] as const

  it.each(obligatorias)('falla y nombra %s cuando falta', (variable) => {
    const entorno = sinVariables(entornoValido(), variable)

    try {
      parseEnv(entorno)
      expect.unreachable('tenía que haber fallado')
    } catch (error) {
      expect(error).toBeInstanceOf(EnvironmentError)
      const problemas = (error as EnvironmentError).problemas
      expect(problemas.join('\n')).toContain(variable)
    }
  })

  it('rechaza un secreto de sesión demasiado corto y dice por qué', () => {
    expect(() => parseEnv({ ...entornoValido(), SESSION_SECRET: 'corto' })).toThrowError(
      /SESSION_SECRET.*32/,
    )
  })

  it('rechaza una DATABASE_URL que no es de PostgreSQL', () => {
    expect(() => parseEnv({ ...entornoValido(), DATABASE_URL: 'mysql://x' })).toThrowError(
      /DATABASE_URL/,
    )
  })

  it('rechaza el proveedor simulado en producción', () => {
    expect(() =>
      parseEnv({ ...entornoValido(), NODE_ENV: 'production', AUTH_DEV_PROVIDER: 'true' }),
    ).toThrowError(/AUTH_DEV_PROVIDER/)
  })

  it('admite el proveedor simulado fuera de producción', () => {
    const entorno = parseEnv({ ...entornoValido(), AUTH_DEV_PROVIDER: 'true' })
    expect(entorno.AUTH_DEV_PROVIDER).toBe(true)
  })

  it('deja el proveedor simulado apagado cuando no se declara', () => {
    expect(parseEnv(entornoValido()).AUTH_DEV_PROVIDER).toBe(false)
  })

  it('acumula todos los problemas, no solo el primero', () => {
    const entorno = sinVariables(entornoValido(), 'REDIS_URL', 'SMTP_URL')

    try {
      parseEnv(entorno)
      expect.unreachable('tenía que haber fallado')
    } catch (error) {
      const problemas = (error as EnvironmentError).problemas
      expect(problemas).toHaveLength(2)
    }
  })
})
