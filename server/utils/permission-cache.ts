import { useRedis } from './redis'

/**
 * Caché de permisos resueltos, con invalidación en todas las réplicas.
 *
 * ## El problema
 *
 * Resolver una capacidad cuesta una consulta. Una página de curso hace
 * decenas. Y hay varias réplicas del proceso web: si cada una guarda lo suyo
 * en memoria, quitarle un rol a alguien lo deja con acceso en las demás
 * hasta que caduque. Eso no es un problema de rendimiento, es un agujero.
 *
 * ## La solución, y por qué esta
 *
 * Un **contador de versión en Redis**, compartido. La versión forma parte de
 * la clave: `perm:v7:42:310`. Cambiar cualquier asignación, anulación, rol o
 * trozo de jerarquía hace `INCR` sobre ese contador, y en ese instante
 * **todas las claves de todas las réplicas quedan inalcanzables a la vez**.
 * No hay que borrar nada ni avisar a nadie: las entradas viejas caducan
 * solas y nunca se vuelven a leer.
 *
 * El precio es que invalida **todo**, no solo lo afectado. Para un LMS es el
 * intercambio correcto: los permisos cambian poco (matrículas, un cambio de
 * rol) y se consultan muchísimo. Afinar la granularidad sería más rápido en
 * el caso raro y más fácil de equivocar en el caso frecuente, y equivocarse
 * aquí significa conceder acceso que nadie concedió.
 *
 * ## Si Redis no está
 *
 * Se resuelve contra Postgres y punto. Una caché caída nunca decide: ni
 * concede ni deniega. Lo peor que puede pasar es que vaya más lento.
 *
 * T-014 · REQ-012 · ADR-0008, ADR-0011
 */

const CLAVE_DE_VERSION = 'perm:version'
const VIGENCIA_SEGUNDOS = 15 * 60

function claveDePersona(version: string, userId: number, contextId: number): string {
  return `perm:v${version}:${userId}:${contextId}`
}

/** La versión actual. Si Redis no responde, no hay caché que valga. */
async function versionActual(): Promise<string | null> {
  try {
    const version = await useRedis().get(CLAVE_DE_VERSION)
    return version ?? '0'
  } catch {
    return null
  }
}

/**
 * Lo que la caché sabe de estas capacidades para esta persona y contexto.
 *
 * Devuelve solo las que estaban. Las que falten hay que resolverlas; eso lo
 * decide quien llama, que es el servicio.
 */
export async function leerCache(
  userId: number,
  contextId: number,
  capacidades: readonly string[],
): Promise<Map<string, boolean>> {
  const encontradas = new Map<string, boolean>()
  if (capacidades.length === 0) return encontradas

  const version = await versionActual()
  if (version === null) return encontradas

  try {
    const valores = await useRedis().hmget(
      claveDePersona(version, userId, contextId),
      ...capacidades,
    )
    capacidades.forEach((capacidad, i) => {
      const valor = valores[i]
      if (valor === '1' || valor === '0') encontradas.set(capacidad, valor === '1')
    })
  } catch {
    return new Map()
  }
  return encontradas
}

/** Guarda lo resuelto. Si falla, no pasa nada: se volverá a resolver. */
export async function escribirCache(
  userId: number,
  contextId: number,
  decisiones: ReadonlyMap<string, boolean>,
): Promise<void> {
  if (decisiones.size === 0) return

  const version = await versionActual()
  if (version === null) return

  const clave = claveDePersona(version, userId, contextId)
  const campos: Record<string, string> = {}
  for (const [capacidad, permitido] of decisiones) campos[capacidad] = permitido ? '1' : '0'

  try {
    await useRedis().hset(clave, campos)
    await useRedis().expire(clave, VIGENCIA_SEGUNDOS)
  } catch {
    // Una caché que no escribe sigue siendo correcta. No se registra como
    // error de la petición; la salud de Redis la vigila `/api/readyz`.
  }
}

/**
 * Invalida **todo**, en todas las réplicas, de golpe.
 *
 * Lo llama quien cambia algo que afecta a una decisión: asignar o quitar un
 * rol, crear o borrar una anulación, editar un rol, mover o borrar un
 * contexto. Si aparece una quinta cosa que afecte, se llama aquí también;
 * olvidarlo es un agujero, no una lentitud.
 */
export async function invalidarPermisos(): Promise<void> {
  try {
    await useRedis().incr(CLAVE_DE_VERSION)
  } catch {
    // Si Redis no está, no hay caché que invalidar: al volver, el contador
    // vuelve de donde estaba o de cero, y en los dos casos las claves
    // guardadas con la versión anterior dejan de leerse o caducan solas.
  }
}
