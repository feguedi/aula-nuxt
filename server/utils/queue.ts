import { Queue, Worker, type ConnectionOptions, type Processor } from 'bullmq'
import { Redis } from 'ioredis'
import { useEnv } from './env'

/**
 * Las colas (REQ-083, ADR-0011, ADR-0016).
 *
 * ## Por qué BullMQ no usa el cliente de Redis compartido
 *
 * `useRedis()` está configurado para **caer rápido**: `maxRetriesPerRequest: 2`
 * y `enableOfflineQueue: false`. Para una caché es lo correcto —si Redis no
 * responde, se resuelve contra Postgres y se sigue—.
 *
 * Para una cola es exactamente lo contrario. Un worker se pasa la vida en un
 * `BRPOPLPUSH` bloqueante que, por definición, no responde hasta que haya
 * trabajo; con un límite de reintentos, ioredis lo aborta. BullMQ lo exige:
 * `maxRetriesPerRequest` tiene que ser `null`. Y si Redis parpadea, un worker
 * no debe rendirse, debe esperar: perder la conexión no es perder el trabajo.
 *
 * De ahí que haya dos clientes con configuraciones opuestas. No es
 * duplicación: es que caché y cola quieren cosas distintas de la misma pieza.
 */

/** Las colas del núcleo. Un módulo no crea colas: usa estas. */
export const COLAS = ['eventos', 'correo', 'archivos', 'mantenimiento'] as const
export type NombreDeCola = (typeof COLAS)[number]

/**
 * Prefijo de todas las claves de cola, para no mezclarlas con `sess:` ni con
 * `cache:` (ADR-0011). Las pruebas lo cambian para no pisarse entre sí.
 */
let prefijo = 'queue'

/** Solo para las pruebas: aísla las colas de una prueba de las de otra. */
export function usarPrefijoDeCola(nuevo: string): void {
  prefijo = nuevo
}

export function prefijoDeCola(): string {
  return prefijo
}

let conexion: Redis | undefined

function conexionDeColas(): Redis {
  conexion ??= new Redis(useEnv().REDIS_URL, {
    // Obligatorio para BullMQ: las órdenes bloqueantes no pueden tener
    // límite de reintentos. Ver la explicación de arriba.
    maxRetriesPerRequest: null,
    enableOfflineQueue: true,
    lazyConnect: true,
  })
  return conexion
}

const colas = new Map<NombreDeCola, Queue>()

export function useCola(nombre: NombreDeCola): Queue {
  let cola = colas.get(nombre)
  if (!cola) {
    cola = new Queue(nombre, {
      connection: conexionDeColas() as unknown as ConnectionOptions,
      prefix: prefijo,
      defaultJobOptions: {
        attempts: 5,
        // Retroceso exponencial (REQ-083): 1 s, 2 s, 4 s, 8 s. Que el primer
        // reintento sea casi inmediato es deliberado: la mayoría de fallos
        // son parpadeos de red y se arreglan solos.
        backoff: { type: 'exponential', delay: 1000 },
        // Los trabajos cumplidos se tiran; los fallidos se guardan. Un
        // trabajo fallido es información —la cola de fallidos del criterio
        // de aceptación—, uno cumplido solo ocupa memoria de Redis.
        removeOnComplete: { count: 100 },
        removeOnFail: false,
      },
    })
    colas.set(nombre, cola)
  }
  return cola
}

/** Arranca un consumidor. Solo lo llaman los procesos worker. */
export function arrancarConsumidor(
  nombre: NombreDeCola,
  procesar: Processor,
  concurrencia = 4,
): Worker {
  return new Worker(nombre, procesar, {
    connection: conexionDeColas() as unknown as ConnectionOptions,
    prefix: prefijo,
    concurrency: concurrencia,
  })
}

/** Cierra colas y conexión. Apagado ordenado y pruebas. */
export async function cerrarColas(): Promise<void> {
  await Promise.all([...colas.values()].map((c) => c.close().catch(() => undefined)))
  colas.clear()
  if (conexion) {
    const aCerrar = conexion
    conexion = undefined
    await aCerrar.quit().catch(() => undefined)
  }
}
