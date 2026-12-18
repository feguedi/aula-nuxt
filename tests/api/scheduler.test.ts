import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { applySchema, prepararEntorno, testPrisma } from '../fixtures/database'
import { pasada, sincronizarDeclaraciones } from '~~/server/services/scheduler.service'
import {
  anotarDesenlace,
  habilitar,
  pedirEjecucionInmediata,
  porNombre,
  registrar,
  vencidas,
} from '~~/server/repositories/scheduled-task.repository'
import { registrarTarea, vaciarRegistro } from '~~/server/tasks/registry'
import { conCerrojo, intentarCerrar } from '~~/server/utils/lock'
import { cerrarRedis, useRedis } from '~~/server/utils/redis'

/**
 * El planificador, sobre PostgreSQL y Redis de verdad (REQ-082).
 *
 * El criterio que de verdad cuesta es «con dos réplicas, exactamente una
 * vez». Aquí se prueba por partida doble, porque son **dos** mecanismos
 * distintos y fallan de maneras distintas: el cerrojo impide el solape, y la
 * relectura impide la repetición en fila. Probar solo el cerrojo deja pasar
 * el segundo fallo, que además es el más difícil de ver en producción.
 */
const prisma = testPrisma()

const AYER = new Date(Date.now() - 24 * 60 * 60_000)

/** Cuántas veces se ejecutó cada tarea en la prueba en curso. */
let ejecuciones: string[] = []

function tareaDePrueba(nombre: string, opciones: { tarda?: number; falla?: string } = {}): void {
  registrarTarea({
    componente: 'test',
    nombre,
    calendario: '*/5 * * * *',
    descripcion: `Tarea de prueba «${nombre}».`,
    duracionEsperadaMs: 10_000,
    ejecutar: async () => {
      ejecuciones.push(nombre)
      if (opciones.tarda) await new Promise((listo) => setTimeout(listo, opciones.tarda))
      if (opciones.falla) throw new Error(opciones.falla)
    },
  })
}

/** La deja vencida: next_run_at en el pasado. */
async function dejarVencida(nombre: string): Promise<number> {
  await registrar({ component: 'test', name: nombre, schedule: '*/5 * * * *', nextRunAt: AYER })
  const fila = await porNombre('test', nombre)
  if (!fila) throw new Error(`no se registró la tarea ${nombre}`)
  await prisma.scheduledTask.update({ where: { id: fila.id }, data: { nextRunAt: AYER } })
  return fila.id
}

beforeAll(async () => {
  applySchema()
  prepararEntorno()
  await useRedis()
    .connect()
    .catch(() => undefined)
})

beforeEach(async () => {
  vaciarRegistro()
  ejecuciones = []
  await prisma.scheduledTask.deleteMany()
  await prisma.eventLog.deleteMany()
  await prisma.adhocTask.deleteMany()
  // Los cerrojos de una prueba no deben sobrevivir a la siguiente.
  const claves = await useRedis().keys('queue:lock:*')
  if (claves.length > 0) await useRedis().del(...claves)
})

afterAll(async () => {
  await prisma.scheduledTask.deleteMany()
  await prisma.eventLog.deleteMany()
  await prisma.adhocTask.deleteMany()
  await prisma.$disconnect()
  await cerrarRedis()
})

describe('el cerrojo distribuido', () => {
  it('solo lo coge uno', async () => {
    const primero = await intentarCerrar('prueba', 5_000)
    const segundo = await intentarCerrar('prueba', 5_000)

    expect(primero).not.toBeNull()
    expect(segundo).toBeNull()

    await primero?.soltar()
    const tercero = await intentarCerrar('prueba', 5_000)
    expect(tercero).not.toBeNull()
    await tercero?.soltar()
  })

  it('caduca solo, para que un proceso muerto no bloquee nada para siempre', async () => {
    const cerrojo = await intentarCerrar('efimero', 150)
    expect(cerrojo).not.toBeNull()
    // Nadie lo suelta: se simula un worker que muere a media tarea.
    await new Promise((listo) => setTimeout(listo, 250))

    const siguiente = await intentarCerrar('efimero', 5_000)
    expect(siguiente).not.toBeNull()
    await siguiente?.soltar()
  })

  it('quien ya no es su dueño no lo suelta', async () => {
    // Este es el fallo sutil que el script Lua evita: A se eterniza, su
    // cerrojo caduca, B lo coge, A termina y hace DEL. Sin la comprobación,
    // A soltaría el cerrojo **de B** y un tercero entraría mientras B
    // sigue trabajando.
    const a = await intentarCerrar('relevo', 150)
    await new Promise((listo) => setTimeout(listo, 250))
    const b = await intentarCerrar('relevo', 5_000)
    expect(b).not.toBeNull()

    await a?.soltar()

    // B sigue siendo el dueño: nadie más puede entrar.
    const c = await intentarCerrar('relevo', 5_000)
    expect(c).toBeNull()
    await b?.soltar()
  })

  it('renovar mantiene el cerrojo más allá de su caducidad inicial', async () => {
    let seColo = false
    const resultado = await conCerrojo('largo', 300, async () => {
      // La tarea dura el triple que la caducidad. Si no se renovara, a mitad
      // de camino otro podría entrar.
      await new Promise((listo) => setTimeout(listo, 900))
      seColo = (await intentarCerrar('largo', 1000)) !== null
    })

    expect(resultado.ejecutada).toBe(true)
    expect(seColo).toBe(false)
  })

  it('conCerrojo lo suelta aunque la tarea reviente', async () => {
    await expect(
      conCerrojo('explota', 5_000, async () => {
        throw new Error('revienta')
      }),
    ).rejects.toThrow('revienta')

    const despues = await intentarCerrar('explota', 5_000)
    expect(despues).not.toBeNull()
    await despues?.soltar()
  })
})

describe('con dos réplicas, exactamente una vez (REQ-082)', () => {
  it('dos pasadas a la vez: la tarea se ejecuta una sola vez', async () => {
    tareaDePrueba('concurrente', { tarda: 200 })
    await dejarVencida('concurrente')

    // Las dos réplicas, de verdad solapadas: la segunda arranca mientras la
    // primera tiene el cerrojo puesto.
    const [a, b] = await Promise.all([pasada(), pasada()])

    expect(ejecuciones).toEqual(['concurrente'])

    const estados = [...a, ...b].map((d) => d.estado).sort()
    expect(estados).toEqual(['ejecutada', 'ocupada'])
  })

  it('cinco a la vez tampoco la repiten', async () => {
    tareaDePrueba('multitud', { tarda: 150 })
    await dejarVencida('multitud')

    await Promise.all([pasada(), pasada(), pasada(), pasada(), pasada()])

    expect(ejecuciones).toEqual(['multitud'])
  })

  it('una réplica con la lista rancia tampoco la repite', async () => {
    // El fallo que esto cubre no lo evita el cerrojo. Dos réplicas listan las
    // tareas vencidas en el mismo segundo. A coge el cerrojo, ejecuta,
    // adelanta la hora y suelta. B coge el cerrojo **después**, así que no se
    // solapan en ningún momento, pero su lista sigue diciendo que la tarea
    // está vencida. Sin la relectura dentro del cerrojo, B la ejecuta otra
    // vez y el criterio se incumple sin que nadie vea una carrera.
    tareaDePrueba('rancia')
    await dejarVencida('rancia')

    const loQueVioLaReplicaB = await vencidas(new Date())
    expect(loQueVioLaReplicaB).toHaveLength(1)

    await pasada()
    expect(ejecuciones).toEqual(['rancia'])

    const desenlaces = await pasada(new Date(), loQueVioLaReplicaB)

    expect(ejecuciones).toEqual(['rancia'])
    expect(desenlaces[0]?.estado).toBe('ya-no-tocaba')
  })

  it('una tarea que este proceso no sabe ejecutar se deja para otro', async () => {
    // Pasa de verdad: un módulo activo en unos workers y no en otros.
    await dejarVencida('ajena')

    const desenlaces = await pasada()

    expect(desenlaces[0]?.estado).toBe('no-declarada')
    expect(ejecuciones).toEqual([])
    // Y no se toca su fila: sigue vencida para quien sí sepa ejecutarla.
    const fila = await porNombre('test', 'ajena')
    expect(fila?.lastRunAt).toBeNull()
  })
})

describe('qué queda anotado (REQ-082)', () => {
  it('última ejecución, duración, resultado y próxima vez', async () => {
    tareaDePrueba('anotada', { tarda: 60 })
    const id = await dejarVencida('anotada')

    const antes = Date.now()
    await pasada()

    const fila = await prisma.scheduledTask.findUniqueOrThrow({ where: { id } })
    expect(fila.lastResult).toBe('OK')
    expect(fila.lastError).toBeNull()
    expect(fila.lastRunAt?.getTime()).toBeGreaterThanOrEqual(antes - 1000)
    expect(fila.lastDurationMs).toBeGreaterThanOrEqual(50)
    // La próxima vez es futura: si no lo fuera, volvería a estar vencida en
    // el acto y se repetiría en bucle.
    expect(fila.nextRunAt!.getTime()).toBeGreaterThan(Date.now())
  })

  it('una tarea que falla queda anotada con su error y no se reintenta en bucle', async () => {
    tareaDePrueba('rota', { falla: 'se rompió a propósito' })
    const id = await dejarVencida('rota')

    await pasada()

    const fila = await prisma.scheduledTask.findUniqueOrThrow({ where: { id } })
    expect(fila.lastResult).toBe('FAILED')
    expect(fila.lastError).toContain('se rompió a propósito')
    // Replanificada como si hubiera ido bien: reintentar de inmediato una
    // tarea rota es cómo se llena un disco de registro en una noche.
    expect(fila.nextRunAt!.getTime()).toBeGreaterThan(Date.now())

    // Y una segunda pasada no la vuelve a ejecutar.
    await pasada()
    expect(ejecuciones).toEqual(['rota'])
  })

  it('el fallo de una tarea deja un evento en el registro', async () => {
    tareaDePrueba('ruidosa', { falla: 'ay' })
    await dejarVencida('ruidosa')

    await pasada()

    const eventos = await prisma.eventLog.findMany({ where: { eventName: 'core.task.failed' } })
    expect(eventos).toHaveLength(1)
    expect(eventos[0]?.payload).toMatchObject({ tarea: 'ruidosa', componente: 'test' })
  })

  it('una tarea deshabilitada no se ejecuta aunque esté vencida', async () => {
    tareaDePrueba('apagada')
    const id = await dejarVencida('apagada')
    await habilitar(id, false)

    await pasada()

    expect(ejecuciones).toEqual([])
  })

  it('«ejecutar ahora» la adelanta y la siguiente pasada la coge', async () => {
    tareaDePrueba('aMano')
    const id = await dejarVencida('aMano')
    await pasada()
    expect(ejecuciones).toEqual(['aMano'])

    await pedirEjecucionInmediata(id)
    await pasada()

    expect(ejecuciones).toEqual(['aMano', 'aMano'])
  })
})

describe('sincronizar lo declarado', () => {
  it('da de alta lo que el código declara', async () => {
    tareaDePrueba('nueva')
    const cuantas = await sincronizarDeclaraciones()

    expect(cuantas).toBe(1)
    const fila = await porNombre('test', 'nueva')
    expect(fila?.schedule).toBe('*/5 * * * *')
    expect(fila?.isEnabled).toBe(true)
    expect(fila?.nextRunAt!.getTime()).toBeGreaterThan(Date.now())
  })

  it('no pisa lo que cambió quien administra', async () => {
    // El caso real: alguien apaga una tarea porque está causando una avería,
    // y el siguiente despliegue la vuelve a encender en silencio. Se
    // reproduciría la misma avería y nadie entendería por qué.
    tareaDePrueba('respetada')
    await sincronizarDeclaraciones()
    const fila = await porNombre('test', 'respetada')
    await habilitar(fila!.id, false)

    await sincronizarDeclaraciones()

    const despues = await porNombre('test', 'respetada')
    expect(despues?.isEnabled).toBe(false)
  })

  it('tampoco borra el historial de ejecuciones', async () => {
    tareaDePrueba('conHistoria')
    await sincronizarDeclaraciones()
    const fila = await porNombre('test', 'conHistoria')
    await anotarDesenlace(fila!.id, {
      lastRunAt: AYER,
      lastDurationMs: 1234,
      lastResult: 'OK',
      lastError: null,
      nextRunAt: new Date(Date.now() + 60_000),
    })

    await sincronizarDeclaraciones()

    const despues = await porNombre('test', 'conHistoria')
    expect(despues?.lastDurationMs).toBe(1234)
    expect(despues?.lastRunAt?.toISOString()).toBe(AYER.toISOString())
  })
})
