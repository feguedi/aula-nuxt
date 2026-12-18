import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { z } from 'zod'
import { definirEvento } from '@aula/core'
import { applySchema, prepararEntorno, testPrisma } from '../fixtures/database'
import {
  DatosDeEventoInvalidos,
  TRABAJO_DE_REPARTO,
  emitir,
  repartirA,
  reponerSinRepartir,
} from '~~/server/services/event.service'
import {
  observar,
  olvidarObservadoresDe,
  vaciarObservadores,
  ObservadorDuplicado,
} from '~~/server/events/bus'
import { consultar, purgar } from '~~/server/repositories/event-log.repository'
import { usarPrefijoDeCola, cerrarColas } from '~~/server/utils/queue'
import { cerrarRedis, useRedis } from '~~/server/utils/redis'

/**
 * Eventos y registro, sobre PostgreSQL y Redis de verdad (REQ-080, REQ-081).
 */
const prisma = testPrisma()

const ALGO_PASO = definirEvento({
  nombre: 'test.cosa.pasada',
  componente: 'test',
  descripcion: 'Pasó algo en la prueba.',
  datos: z.object({ cuanto: z.number().int(), quien: z.string().optional() }),
})

let atendidos: string[] = []

beforeAll(async () => {
  applySchema()
  prepararEntorno()
  usarPrefijoDeCola('prueba-eventos')
  await useRedis()
    .connect()
    .catch(() => undefined)
})

beforeEach(async () => {
  vaciarObservadores()
  atendidos = []
  await prisma.eventLog.deleteMany()
  await prisma.adhocTask.deleteMany()
})

afterAll(async () => {
  await prisma.eventLog.deleteMany()
  await prisma.adhocTask.deleteMany()
  await prisma.$disconnect()
  await cerrarColas()
  await cerrarRedis()
})

describe('emitir deja constancia', () => {
  it('escribe una fila con todo lo que se le dio', async () => {
    const id = await emitir(ALGO_PASO, {
      actorId: 7,
      relatedUserId: 9,
      contextId: 3,
      courseId: 42,
      objeto: { tipo: 'cosa', id: 11 },
      ip: '10.0.0.4',
      datos: { cuanto: 5, quien: 'alguien' },
    })

    const fila = await prisma.eventLog.findUniqueOrThrow({ where: { id } })
    expect(fila.eventName).toBe('test.cosa.pasada')
    expect(fila.component).toBe('test')
    expect(fila.actorId).toBe(7)
    expect(fila.relatedUserId).toBe(9)
    expect(fila.contextId).toBe(3)
    expect(fila.courseId).toBe(42)
    expect(fila.objectType).toBe('cosa')
    expect(fila.objectId).toBe(11)
    expect(fila.ip).toBe('10.0.0.4')
    expect(fila.payload).toEqual({ cuanto: 5, quien: 'alguien' })
  })

  it('lo que no se dice queda en nulo, no en cero ni en cadena vacía', async () => {
    // Un actor en cero sería una persona inexistente; nulo dice «no consta»,
    // que es distinto y es la verdad cuando quien actúa es el sistema.
    const id = await emitir(ALGO_PASO, { datos: { cuanto: 1 } })
    const fila = await prisma.eventLog.findUniqueOrThrow({ where: { id } })

    expect(fila.actorId).toBeNull()
    expect(fila.courseId).toBeNull()
    expect(fila.objectType).toBeNull()
    expect(fila.ip).toBeNull()
  })

  it('valida los datos al emitir, no al leer', async () => {
    // Un evento se guarda para siempre y se consulta años después. Si entra
    // deformado, el error aparece cuando ya no hay forma de reconstruirlo.
    await expect(
      // @ts-expect-error el esquema exige un entero: esto es justo lo que se impide
      emitir(ALGO_PASO, { datos: { cuanto: 'muchísimo' } }),
    ).rejects.toThrow(DatosDeEventoInvalidos)

    expect(await prisma.eventLog.count()).toBe(0)
  })

  it('un entero que no lo es tampoco cuela', async () => {
    await expect(emitir(ALGO_PASO, { datos: { cuanto: 1.5 } })).rejects.toThrow(
      /no cumplen su esquema/,
    )
  })
})

describe('los observadores no corren en quien emite', () => {
  it('emitir encola un trabajo por observador y no los ejecuta', async () => {
    observar(ALGO_PASO, {
      id: 'test.uno',
      componente: 'test',
      manejar: async () => {
        atendidos.push('uno')
      },
    })
    observar(ALGO_PASO, {
      id: 'test.dos',
      componente: 'test',
      manejar: async () => {
        atendidos.push('dos')
      },
    })

    await emitir(ALGO_PASO, { datos: { cuanto: 1 } })

    // Nadie se ha ejecutado todavía: eso es el worker.
    expect(atendidos).toEqual([])

    const trabajos = await prisma.adhocTask.findMany({ orderBy: { id: 'asc' } })
    expect(trabajos).toHaveLength(2)
    expect(trabajos.every((t) => t.jobName === TRABAJO_DE_REPARTO)).toBe(true)
    expect(trabajos.every((t) => t.queue === 'eventos')).toBe(true)
  })

  it('un observador que tarda una eternidad no retrasa a quien emite', async () => {
    observar(ALGO_PASO, {
      id: 'test.lento',
      componente: 'test',
      manejar: async () => {
        await new Promise((listo) => setTimeout(listo, 5_000))
      },
    })

    const empezo = Date.now()
    await emitir(ALGO_PASO, { datos: { cuanto: 1 } })
    // Sin reparto diferido, esto tardaría cinco segundos. El `try/catch` que
    // se suele usar para este criterio no arreglaría la lentitud, solo el
    // error: por eso aquí los observadores no corren en la petición.
    expect(Date.now() - empezo).toBeLessThan(1_000)
  })

  it('un observador que revienta no afecta a quien emitió', async () => {
    observar(ALGO_PASO, {
      id: 'test.roto',
      componente: 'test',
      manejar: async () => {
        throw new Error('revienta')
      },
    })

    const id = await emitir(ALGO_PASO, { datos: { cuanto: 1 } })
    expect(id).toBeGreaterThan(0)

    // Y al ejecutarlo de verdad, el fallo sí se propaga: es lo que hace que
    // BullMQ lo reintente y acabe en la cola de fallidos. Tragárselo dejaría
    // el trabajo por cumplido y la avería invisible.
    await expect(repartirA(id, 'test.roto')).rejects.toThrow('revienta')
  })

  it('un evento sin observadores queda repartido al nacer', async () => {
    const id = await emitir(ALGO_PASO, { datos: { cuanto: 1 } })

    const fila = await prisma.eventLog.findUniqueOrThrow({ where: { id } })
    expect(fila.dispatchedAt).not.toBeNull()
    expect(await prisma.adhocTask.count()).toBe(0)
  })

  it('el observador recibe el evento entero y con sus datos tipados', async () => {
    let recibido: unknown
    observar(ALGO_PASO, {
      id: 'test.mirón',
      componente: 'test',
      manejar: async (evento) => {
        recibido = { nombre: evento.nombre, datos: evento.datos, objeto: evento.objeto }
      },
    })

    const id = await emitir(ALGO_PASO, {
      objeto: { tipo: 'cosa', id: 3 },
      datos: { cuanto: 8 },
    })
    await repartirA(id, 'test.mirón')

    expect(recibido).toEqual({
      nombre: 'test.cosa.pasada',
      datos: { cuanto: 8 },
      objeto: { tipo: 'cosa', id: 3 },
    })
  })
})

describe('el registro de observadores', () => {
  it('no admite dos con el mismo identificador', async () => {
    const uno = { id: 'test.repe', componente: 'test', manejar: async () => {} }
    observar(ALGO_PASO, uno)
    expect(() => observar(ALGO_PASO, uno)).toThrow(ObservadorDuplicado)
  })

  it('olvidar los de un componente no toca los de otro', async () => {
    observar(ALGO_PASO, { id: 'a.uno', componente: 'a', manejar: async () => {} })
    observar(ALGO_PASO, { id: 'b.uno', componente: 'b', manejar: async () => {} })

    olvidarObservadoresDe('a')

    await emitir(ALGO_PASO, { datos: { cuanto: 1 } })
    const trabajos = await prisma.adhocTask.findMany()
    expect(trabajos).toHaveLength(1)
    expect(trabajos[0]?.payload).toMatchObject({ observador: 'b.uno' })
  })

  it('repartir a un observador que ya no existe no es un error', async () => {
    // Pasa de verdad: el módulo se desactivó entre que se encoló y ahora.
    const id = await emitir(ALGO_PASO, { datos: { cuanto: 1 } })
    await expect(repartirA(id, 'fantasma')).resolves.toBeUndefined()
  })
})

describe('eventos nacidos dentro de una transacción', () => {
  it('no se reparten hasta que la reposición los recoge', async () => {
    observar(ALGO_PASO, {
      id: 'test.transaccional',
      componente: 'test',
      manejar: async () => {},
    })

    let id = 0
    await prisma.$transaction(async (tx) => {
      id = await emitir(ALGO_PASO, { datos: { cuanto: 1 }, dentroDe: tx })
    })

    // Encolar dentro de la transacción sería encolar trabajo sobre algo que
    // todavía puede deshacerse.
    const fila = await prisma.eventLog.findUniqueOrThrow({ where: { id } })
    expect(fila.dispatchedAt).toBeNull()
    expect(await prisma.adhocTask.count()).toBe(0)
  })

  it('y si la transacción se deshace, no queda ni el evento', async () => {
    await prisma
      .$transaction(async (tx) => {
        await emitir(ALGO_PASO, { datos: { cuanto: 1 }, dentroDe: tx })
        throw new Error('se deshace')
      })
      .catch(() => undefined)

    // Registrar lo que no pasó es peor que no registrar.
    expect(await prisma.eventLog.count()).toBe(0)
  })

  it('la reposición los reparte, respetando el margen', async () => {
    observar(ALGO_PASO, { id: 'test.repuesto', componente: 'test', manejar: async () => {} })

    let id = 0
    await prisma.$transaction(async (tx) => {
      id = await emitir(ALGO_PASO, { datos: { cuanto: 1 }, dentroDe: tx })
    })

    // Con el margen por defecto no lo toca: acaba de nacer, y uno recién
    // nacido podría estar encolándose ahora mismo en otro proceso.
    expect(await reponerSinRepartir(500)).toBe(0)

    // Sin margen, sí.
    expect(await reponerSinRepartir(500, 0)).toBe(1)

    const fila = await prisma.eventLog.findUniqueOrThrow({ where: { id } })
    expect(fila.dispatchedAt).not.toBeNull()
    expect(await prisma.adhocTask.count()).toBe(1)
  })

  it('reponer dos veces no duplica el trabajo', async () => {
    observar(ALGO_PASO, { id: 'test.unavez', componente: 'test', manejar: async () => {} })
    await prisma.$transaction(async (tx) => {
      await emitir(ALGO_PASO, { datos: { cuanto: 1 }, dentroDe: tx })
    })

    await reponerSinRepartir(500, 0)
    await reponerSinRepartir(500, 0)

    expect(await prisma.adhocTask.count()).toBe(1)
  })
})

describe('el visor y la retención (REQ-081)', () => {
  beforeEach(async () => {
    const hace = (dias: number) => new Date(Date.now() - dias * 24 * 60 * 60_000)
    await prisma.eventLog.createMany({
      data: [
        {
          eventName: 'core.a.uno',
          component: 'core',
          courseId: 1,
          actorId: 10,
          occurredAt: hace(1),
        },
        {
          eventName: 'core.a.dos',
          component: 'core',
          courseId: 1,
          actorId: 20,
          occurredAt: hace(5),
        },
        {
          eventName: 'core.a.uno',
          component: 'core',
          courseId: 2,
          actorId: 10,
          occurredAt: hace(40),
        },
        {
          eventName: 'core.b.uno',
          component: 'core',
          courseId: 2,
          actorId: 30,
          occurredAt: hace(400),
        },
      ],
    })
  })

  it('filtra por curso', async () => {
    expect(await consultar({ courseId: 1 })).toHaveLength(2)
  })

  it('filtra por persona', async () => {
    expect(await consultar({ actorId: 10 })).toHaveLength(2)
  })

  it('filtra por tipo', async () => {
    expect(await consultar({ eventName: 'core.a.uno' })).toHaveLength(2)
  })

  it('filtra por fecha', async () => {
    const desde = new Date(Date.now() - 10 * 24 * 60 * 60_000)
    expect(await consultar({ desde })).toHaveLength(2)
  })

  it('combina filtros', async () => {
    expect(await consultar({ courseId: 2, actorId: 10 })).toHaveLength(1)
  })

  it('devuelve lo más nuevo primero y pagina por cursor', async () => {
    const primera = await consultar({ limite: 2 })
    expect(primera).toHaveLength(2)
    expect(primera[0]!.id).toBeGreaterThan(primera[1]!.id)

    const segunda = await consultar({ limite: 2, anteriorA: primera[1]!.id })
    expect(segunda).toHaveLength(2)
    expect(segunda[0]!.id).toBeLessThan(primera[1]!.id)
  })

  it('la purga borra lo viejo y respeta lo reciente', async () => {
    const limite = new Date(Date.now() - 30 * 24 * 60 * 60_000)
    const borrados = await purgar(limite)

    expect(borrados).toBe(2)
    expect(await prisma.eventLog.count()).toBe(2)
  })

  it('la purga en tandas borra todo, no solo la primera tanda', async () => {
    // Con tanda de 1 hacen falta varias vueltas; si el bucle estuviera mal,
    // quedarían filas sin borrar y nadie se enteraría hasta que el disco se
    // llenara.
    const borrados = await purgar(new Date(), 1)
    expect(borrados).toBe(4)
    expect(await prisma.eventLog.count()).toBe(0)
  })
})
