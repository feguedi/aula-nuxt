import type { Worker } from 'bullmq'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { applySchema, prepararEntorno, testPrisma } from '../fixtures/database'
import { TrabajoDesconocido, atender, encolar } from '~~/server/services/queue.service'
import { registrarTrabajo, vaciarRegistro } from '~~/server/tasks/registry'
import { arrancarConsumidor, cerrarColas, useCola, usarPrefijoDeCola } from '~~/server/utils/queue'
import { cerrarRedis, useRedis } from '~~/server/utils/redis'

/**
 * Las colas, contra Redis de verdad (REQ-083).
 *
 * Aquí no se simula BullMQ. Un reintento con retroceso exponencial es una
 * conversación entre el consumidor, Redis y el reloj; con un doble, se
 * estaría probando el doble. El precio son unos segundos de espera reales, y
 * se pagan a gusto: este es el mecanismo del que dependerán el correo, las
 * calificaciones y el antivirus.
 */
const prisma = testPrisma()

let consumidor: Worker | undefined
/** Cuándo se intentó cada trabajo, para medir el retroceso. */
let intentos: number[] = []

beforeAll(async () => {
  applySchema()
  prepararEntorno()
  usarPrefijoDeCola('prueba-colas')
  await useRedis()
    .connect()
    .catch(() => undefined)
})

beforeEach(async () => {
  vaciarRegistro()
  intentos = []
  await prisma.adhocTask.deleteMany()
  await prisma.eventLog.deleteMany()
  await useCola('mantenimiento').obliterate({ force: true })
})

afterEach(async () => {
  await consumidor?.close().catch(() => undefined)
  consumidor = undefined
})

afterAll(async () => {
  await prisma.adhocTask.deleteMany()
  await prisma.$disconnect()
  await cerrarColas()
  await cerrarRedis()
})

/** Arranca un consumidor igual que lo hace el proceso worker. */
function arrancar(): void {
  consumidor = arrancarConsumidor(
    'mantenimiento',
    async (trabajo) => {
      const datos = trabajo.data as { adhocId: number; datos: unknown }
      await atender({
        adhocId: datos.adhocId,
        nombre: trabajo.name,
        datos: datos.datos,
        intento: trabajo.attemptsMade + 1,
      })
    },
    1,
  )
}

async function esperarA(condicion: () => Promise<boolean>, limiteMs = 20_000): Promise<void> {
  const hasta = Date.now() + limiteMs
  while (Date.now() < hasta) {
    if (await condicion()) return
    await new Promise((listo) => setTimeout(listo, 50))
  }
  throw new Error('se agotó la espera')
}

describe('encolar deja rastro antes que trabajo', () => {
  it('el rastro en Postgres existe aunque nadie consuma', async () => {
    registrarTrabajo('test.nada', async () => {})
    const id = await encolar({ cola: 'mantenimiento', nombre: 'test.nada', datos: { a: 1 } })

    const fila = await prisma.adhocTask.findUniqueOrThrow({ where: { id: id! } })
    expect(fila.status).toBe('QUEUED')
    expect(fila.queue).toBe('mantenimiento')
    expect(fila.payload).toEqual({ a: 1 })
    expect(fila.attempts).toBe(0)
  })

  it('un trabajo que nadie sabe atender falla con un error que lo dice', async () => {
    await expect(
      atender({ adhocId: 1, nombre: 'test.inexistente', datos: {}, intento: 1 }),
    ).rejects.toThrow(TrabajoDesconocido)
  })
})

describe('la clave de unicidad (REQ-083)', () => {
  it('no encola dos veces lo mismo mientras siga pendiente', async () => {
    registrarTrabajo('test.unico', async () => {})

    const primero = await encolar({
      cola: 'mantenimiento',
      nombre: 'test.unico',
      datos: {},
      claveUnica: 'recalcular:curso:5',
    })
    const segundo = await encolar({
      cola: 'mantenimiento',
      nombre: 'test.unico',
      datos: {},
      claveUnica: 'recalcular:curso:5',
    })

    expect(primero).toBeGreaterThan(0)
    // `null` no es un fallo: es que la unicidad hizo su trabajo.
    expect(segundo).toBeNull()
    expect(await prisma.adhocTask.count()).toBe(1)
  })

  it('pero sí admite la misma clave una vez cumplido el anterior', async () => {
    // «Recalcular las notas del curso 5» se pide muchas veces; lo que no
    // puede pasar es que se pida dos veces a la vez. Un índice único a secas
    // prohibiría también lo primero.
    registrarTrabajo('test.unico', async () => {})
    const primero = await encolar({
      cola: 'mantenimiento',
      nombre: 'test.unico',
      datos: {},
      claveUnica: 'recalcular:curso:5',
    })
    await prisma.adhocTask.update({ where: { id: primero! }, data: { status: 'DONE' } })

    const segundo = await encolar({
      cola: 'mantenimiento',
      nombre: 'test.unico',
      datos: {},
      claveUnica: 'recalcular:curso:5',
    })

    expect(segundo).toBeGreaterThan(0)
    expect(await prisma.adhocTask.count()).toBe(2)
  })

  it('claves distintas no se estorban', async () => {
    registrarTrabajo('test.unico', async () => {})
    for (const curso of [1, 2, 3]) {
      await encolar({
        cola: 'mantenimiento',
        nombre: 'test.unico',
        datos: {},
        claveUnica: `recalcular:curso:${curso}`,
      })
    }
    expect(await prisma.adhocTask.count()).toBe(3)
  })

  it('sin clave, se encola tantas veces como se pida', async () => {
    registrarTrabajo('test.suelto', async () => {})
    await encolar({ cola: 'mantenimiento', nombre: 'test.suelto', datos: {} })
    await encolar({ cola: 'mantenimiento', nombre: 'test.suelto', datos: {} })
    expect(await prisma.adhocTask.count()).toBe(2)
  })
})

describe('reintentos y cola de fallidos (REQ-083)', () => {
  it('un trabajo que va bien se cumple y queda anotado', async () => {
    let corrio = 0
    registrarTrabajo('test.bueno', async () => {
      corrio++
    })
    arrancar()

    const id = await encolar({ cola: 'mantenimiento', nombre: 'test.bueno', datos: { x: 1 } })
    await esperarA(
      async () => (await prisma.adhocTask.findUnique({ where: { id: id! } }))?.status === 'DONE',
    )

    expect(corrio).toBe(1)
    const fila = await prisma.adhocTask.findUniqueOrThrow({ where: { id: id! } })
    expect(fila.status).toBe('DONE')
    expect(fila.lastError).toBeNull()
  })

  it('un trabajo que falla reintenta con retroceso creciente y acaba en fallidos', async () => {
    registrarTrabajo('test.malo', async () => {
      intentos.push(Date.now())
      throw new Error('no hay manera')
    })
    arrancar()

    const id = await encolar({
      cola: 'mantenimiento',
      nombre: 'test.malo',
      datos: {},
      intentos: 3,
    })

    await esperarA(
      async () => (await prisma.adhocTask.findUnique({ where: { id: id! } }))?.status === 'FAILED',
    )

    // Tres intentos, no uno: el primero y dos reintentos.
    expect(intentos).toHaveLength(3)

    // El retroceso crece. Con base de un segundo: ~1 s y luego ~2 s. Se
    // comprueba que el segundo hueco sea claramente mayor que el primero, no
    // un valor exacto: medir milisegundos contra un reloj real es la forma
    // segura de escribir una prueba que a veces pasa.
    const hueco1 = intentos[1]! - intentos[0]!
    const hueco2 = intentos[2]! - intentos[1]!
    expect(hueco1).toBeGreaterThanOrEqual(800)
    expect(hueco2).toBeGreaterThan(hueco1 * 1.5)

    const fila = await prisma.adhocTask.findUniqueOrThrow({ where: { id: id! } })
    expect(fila.status).toBe('FAILED')
    expect(fila.attempts).toBe(3)
    expect(fila.lastError).toContain('no hay manera')

    // Y sigue en la cola de fallidos de Redis, no desaparecido: es lo que
    // permite mirarlo y relanzarlo (runbook R-03).
    const fallidos = await useCola('mantenimiento').getFailed()
    expect(fallidos.map((f) => f.id)).toContain(`adhoc-${id}`)
  }, 30_000)

  it('mientras le queden intentos sigue pendiente, no fallido', async () => {
    let veces = 0
    registrarTrabajo('test.aLaTercera', async () => {
      veces++
      if (veces < 2) throw new Error('todavía no')
    })
    arrancar()

    const id = await encolar({
      cola: 'mantenimiento',
      nombre: 'test.aLaTercera',
      datos: {},
      intentos: 3,
    })

    await esperarA(
      async () => (await prisma.adhocTask.findUnique({ where: { id: id! } }))?.status === 'DONE',
    )

    const fila = await prisma.adhocTask.findUniqueOrThrow({ where: { id: id! } })
    expect(fila.status).toBe('DONE')
    expect(veces).toBe(2)
    // El error del intento fallido se limpia al cumplirse: si quedara, el
    // visor mostraría un trabajo cumplido con cara de roto.
    expect(fila.lastError).toBeNull()
  }, 30_000)

  it('un trabajo ya cumplido que vuelve a aparecer no se repite', async () => {
    // Pasa cuando la reposición y Redis llegan a la vez al mismo trabajo.
    let corrio = 0
    registrarTrabajo('test.idempotente', async () => {
      corrio++
    })
    const id = await encolar({ cola: 'mantenimiento', nombre: 'test.idempotente', datos: {} })
    await prisma.adhocTask.update({ where: { id: id! }, data: { status: 'DONE' } })

    await atender({ adhocId: id!, nombre: 'test.idempotente', datos: {}, intento: 1 })

    expect(corrio).toBe(0)
  })
})
