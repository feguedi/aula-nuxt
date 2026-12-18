import { randomUUID } from 'node:crypto'
import { useRedis } from './redis'

/**
 * Cerrojo distribuido sobre Redis (ADR-0003).
 *
 * Es la pieza que hace que una tarea programada se ejecute **exactamente una
 * vez** aunque haya varias réplicas de worker. Tiene dos detalles que parecen
 * pedantería y no lo son.
 *
 * **1. El cerrojo caduca.** Si un worker muere a media tarea, un cerrojo sin
 * caducidad deja la tarea bloqueada para siempre y nadie se entera hasta que
 * alguien pregunta por qué no se envían los recordatorios. Con caducidad, el
 * sistema se cura solo; el precio es que una tarea más lenta que su caducidad
 * puede solaparse, y por eso la caducidad se renueva mientras dura.
 *
 * **2. Solo suelta quien cerró.** Si A coge el cerrojo, se eterniza, el
 * cerrojo caduca, B lo coge, y entonces A termina y hace `DEL`, A estaría
 * soltando el cerrojo *de B*, y C entraría mientras B sigue trabajando. Por
 * eso cada cerrojo guarda un valor propio y solo se borra si coincide, en un
 * script Lua para que comprobar y borrar sean un solo paso.
 */

const SOLTAR = `
if redis.call('get', KEYS[1]) == ARGV[1] then
  return redis.call('del', KEYS[1])
else
  return 0
end
`

const RENOVAR = `
if redis.call('get', KEYS[1]) == ARGV[1] then
  return redis.call('pexpire', KEYS[1], ARGV[2])
else
  return 0
end
`

export interface Cerrojo {
  readonly clave: string
  /** Renueva la caducidad. Devuelve false si ya no somos sus dueños. */
  renovar: () => Promise<boolean>
  /** Suelta, solo si seguimos siendo sus dueños. */
  soltar: () => Promise<void>
}

/**
 * Intenta cerrar. Devuelve `null` si otro lo tiene: eso no es un error, es la
 * respuesta normal en cuatro de cada cinco réplicas.
 */
export async function intentarCerrar(nombre: string, duracionMs: number): Promise<Cerrojo | null> {
  const clave = `queue:lock:${nombre}`
  const valor = randomUUID()
  const redis = useRedis()

  const puesto = await redis.set(clave, valor, 'PX', duracionMs, 'NX')
  if (puesto !== 'OK') return null

  return {
    clave,
    renovar: async () => (await redis.eval(RENOVAR, 1, clave, valor, String(duracionMs))) === 1,
    soltar: async () => {
      await redis.eval(SOLTAR, 1, clave, valor)
    },
  }
}

/**
 * Ejecuta `tarea` con el cerrojo puesto, renovándolo mientras dure.
 *
 * Devuelve `{ ejecutada: false }` si otro lo tenía. Quien llama decide si eso
 * le importa; al planificador no le importa en absoluto, que es el objetivo.
 */
export async function conCerrojo<T>(
  nombre: string,
  duracionMs: number,
  tarea: () => Promise<T>,
): Promise<{ ejecutada: true; valor: T } | { ejecutada: false }> {
  const cerrojo = await intentarCerrar(nombre, duracionMs)
  if (!cerrojo) return { ejecutada: false }

  // Se renueva cada tercio de la caducidad, de modo que haya **dos**
  // oportunidades antes de perderlo: un tirón de red que se coma una
  // renovación no cuesta el cerrojo.
  //
  // El suelo son 50 ms y no un segundo. La primera versión usaba
  // `Math.max(1000, duracionMs / 2)`, y con eso un cerrojo de 300 ms se
  // renovaba por primera vez a los 1000 ms, setecientos milisegundos después
  // de haber caducado: la renovación no servía para nada justamente en los
  // cerrojos cortos. En producción no se habría notado —las tareas reservan
  // minutos— y habría seguido ahí. Lo encontró la prueba «renovar mantiene
  // el cerrojo más allá de su caducidad inicial».
  const cadaCuanto = Math.max(50, Math.floor(duracionMs / 3))
  const renovacion = setInterval(() => {
    void cerrojo.renovar()
  }, cadaCuanto)
  // Un intervalo no debe impedir que el proceso termine.
  renovacion.unref?.()

  try {
    return { ejecutada: true, valor: await tarea() }
  } finally {
    clearInterval(renovacion)
    await cerrojo.soltar()
  }
}
