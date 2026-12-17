import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { applySchema, testPrisma } from '../fixtures/database'
import {
  ContextoError,
  ancestrosDe,
  asegurarContextoDeSistema,
  borrarContexto,
  contextoDe,
  crearContexto,
  moverContexto,
  rutaDeContexto,
} from '~~/server/services/context.service'
import { contextRepository } from '~~/server/repositories/context.repository'
import type { Contexto } from '~~/server/repositories/context.repository'
import type { NivelDeContexto } from '@aula/core'
import { rutaHija } from '@aula/core'

/**
 * La jerarquía de contextos, contra PostgreSQL de verdad.
 *
 * Contra la base real y no contra un simulacro por una razón concreta: lo
 * que aquí se comprueba son el borrado en cascada y el recálculo de rutas en
 * una sola sentencia, y las dos cosas las hace PostgreSQL. Un simulacro
 * probaría el simulacro.
 *
 * T-013 · REQ-010 · ADR-0008
 */
const prisma = testPrisma()

/** Contador para que cada prueba use instancias suyas y no pise a las demás. */
let siguienteInstancia = 1
const instancia = (): number => siguienteInstancia++

beforeAll(() => {
  applySchema()
})

beforeEach(async () => {
  await prisma.context.deleteMany()
})

afterAll(async () => {
  await prisma.context.deleteMany()
  await prisma.$disconnect()
})

/** Sistema → categoría → subcategoría → curso → actividad. */
async function arbolDeEjemplo(): Promise<{
  sistema: Contexto
  categoria: Contexto
  subcategoria: Contexto
  curso: Contexto
  actividad: Contexto
}> {
  const sistema = await asegurarContextoDeSistema()
  const categoria = await crearContexto({
    level: 'CATEGORY',
    instanceId: instancia(),
    parentId: sistema.id,
  })
  const subcategoria = await crearContexto({
    level: 'CATEGORY',
    instanceId: instancia(),
    parentId: categoria.id,
  })
  const curso = await crearContexto({
    level: 'COURSE',
    instanceId: instancia(),
    parentId: subcategoria.id,
  })
  const actividad = await crearContexto({
    level: 'MODULE',
    instanceId: instancia(),
    parentId: curso.id,
  })
  return { sistema, categoria, subcategoria, curso, actividad }
}

/**
 * Inserta un contexto con un identificador elegido a mano.
 *
 * Solo para las pruebas que necesitan identificadores concretos, como la de
 * los prefijos. Escribe la ruta con las mismas funciones que el servicio, de
 * modo que no puede quedar en una forma que el servicio no produciría.
 */
async function insertarConId(entrada: {
  id: number
  level: NivelDeContexto
  padre: Contexto
}): Promise<Contexto> {
  return prisma.context.create({
    data: {
      id: entrada.id,
      level: entrada.level,
      instanceId: instancia(),
      parentId: entrada.padre.id,
      path: rutaHija(entrada.padre.path, entrada.id),
      depth: entrada.padre.depth + 1,
    },
    select: {
      id: true,
      level: true,
      instanceId: true,
      parentId: true,
      path: true,
      depth: true,
    },
  })
}

describe('el contexto de sistema', () => {
  it('se crea una sola vez, lo pidan las veces que lo pidan', async () => {
    const primero = await asegurarContextoDeSistema()
    const segundo = await asegurarContextoDeSistema()

    expect(segundo.id).toBe(primero.id)
    expect(await prisma.context.count({ where: { level: 'SYSTEM' } })).toBe(1)
  })

  it('está a profundidad 1 y su ruta es solo él', async () => {
    const sistema = await asegurarContextoDeSistema()

    expect(sistema.depth).toBe(1)
    expect(sistema.path).toBe(`/${sistema.id}/`)
    expect(sistema.parentId).toBeNull()
  })

  it('no se mueve ni se borra', async () => {
    const sistema = await asegurarContextoDeSistema()
    const categoria = await crearContexto({
      level: 'CATEGORY',
      instanceId: instancia(),
      parentId: sistema.id,
    })

    await expect(moverContexto(sistema.id, categoria.id)).rejects.toMatchObject({
      codigo: 'raiz-inamovible',
    })
    await expect(borrarContexto(sistema.id)).rejects.toMatchObject({
      codigo: 'raiz-inamovible',
    })
  })
})

describe('crear un contexto', () => {
  // REQ-010: «cuando se consulta su ruta de contexto, entonces incluye
  // sistema, todas las categorías ancestras y el curso, en orden».
  it('un curso en una categoría anidada tiene la ruta completa y en orden', async () => {
    const { sistema, categoria, subcategoria, curso } = await arbolDeEjemplo()

    expect(curso.path).toBe(`/${sistema.id}/${categoria.id}/${subcategoria.id}/${curso.id}/`)
    expect(curso.depth).toBe(4)

    const ruta = await rutaDeContexto(curso.id)
    expect(ruta.map((c) => c.id)).toEqual([sistema.id, categoria.id, subcategoria.id, curso.id])

    const ancestros = await ancestrosDe(curso.id)
    expect(ancestros.map((c) => c.id)).toEqual([sistema.id, categoria.id, subcategoria.id])
  })

  it('rechaza una jerarquía imposible y dice qué sí se admite', async () => {
    const sistema = await asegurarContextoDeSistema()

    const error = await crearContexto({
      level: 'COURSE',
      instanceId: instancia(),
      parentId: sistema.id,
    }).catch((e: unknown) => e)

    expect(error).toBeInstanceOf(ContextoError)
    expect((error as ContextoError).codigo).toBe('jerarquia-invalida')
    expect((error as ContextoError).message).toContain('CATEGORY')
  })

  it('no deja crear dos contextos para la misma entidad', async () => {
    const sistema = await asegurarContextoDeSistema()
    const misma = instancia()
    await crearContexto({ level: 'CATEGORY', instanceId: misma, parentId: sistema.id })

    await expect(
      crearContexto({ level: 'CATEGORY', instanceId: misma, parentId: sistema.id }),
    ).rejects.toMatchObject({ codigo: 'ya-existe' })
  })

  it('no cuelga nada de un padre que no existe', async () => {
    await expect(
      crearContexto({ level: 'CATEGORY', instanceId: instancia(), parentId: 999_999 }),
    ).rejects.toMatchObject({ codigo: 'no-encontrado' })
  })

  it('encuentra el contexto de una entidad por su nivel e instancia', async () => {
    const sistema = await asegurarContextoDeSistema()
    const idDeCategoria = instancia()
    const creada = await crearContexto({
      level: 'CATEGORY',
      instanceId: idDeCategoria,
      parentId: sistema.id,
    })

    expect(await contextoDe('CATEGORY', idDeCategoria)).toMatchObject({ id: creada.id })
    expect(await contextoDe('COURSE', idDeCategoria)).toBeNull()
  })
})

describe('mover un contexto', () => {
  // REQ-010: «cuando termina la operación, entonces las rutas de su contexto
  // y las de sus módulos quedan recalculadas».
  it('arrastra todo el subárbol y recalcula rutas y profundidades', async () => {
    const { sistema, categoria, curso, actividad } = await arbolDeEjemplo()
    const destino = await crearContexto({
      level: 'CATEGORY',
      instanceId: instancia(),
      parentId: sistema.id,
    })

    const movido = await moverContexto(curso.id, destino.id)

    expect(movido.path).toBe(`/${sistema.id}/${destino.id}/${curso.id}/`)
    expect(movido.depth).toBe(3)
    expect(movido.parentId).toBe(destino.id)

    const actividadDespues = await contextRepository.porId(actividad.id)
    expect(actividadDespues?.path).toBe(`/${sistema.id}/${destino.id}/${curso.id}/${actividad.id}/`)
    expect(actividadDespues?.depth).toBe(4)
    // La rama de origen deja de tenerlo.
    expect(await contextRepository.contarDescendientes(categoria.path)).toBe(1)
  })

  it('mover a mayor profundidad también ajusta a los descendientes', async () => {
    const { sistema, subcategoria, curso, actividad } = await arbolDeEjemplo()
    const hermana = await crearContexto({
      level: 'CATEGORY',
      instanceId: instancia(),
      parentId: subcategoria.id,
    })

    await moverContexto(curso.id, hermana.id)

    const actividadDespues = await contextRepository.porId(actividad.id)
    expect(actividadDespues?.depth).toBe(6)
    expect(actividadDespues?.path.startsWith(`/${sistema.id}/`)).toBe(true)
  })

  it('no deja meter una rama dentro de sí misma', async () => {
    const { categoria, subcategoria, curso } = await arbolDeEjemplo()

    await expect(moverContexto(categoria.id, subcategoria.id)).rejects.toMatchObject({
      codigo: 'ciclo',
    })
    await expect(moverContexto(categoria.id, curso.id)).rejects.toMatchObject({
      codigo: 'jerarquia-invalida',
    })
    await expect(moverContexto(categoria.id, categoria.id)).rejects.toMatchObject({
      codigo: 'ciclo',
    })
  })

  it('no confunde /1/4/ con /1/40/ al recolocar el subárbol', async () => {
    // Esta es la prueba de la barra final, y la razón de que exista.
    //
    // Los identificadores se fijan a mano porque el escenario necesita dos
    // que sean uno prefijo del otro, y con autoincremento eso no se puede
    // pedir. Se eligen muy altos para no chocar nunca con la secuencia.
    const sistema = await asegurarContextoDeSistema()
    const corta = await insertarConId({
      id: 900_000,
      level: 'CATEGORY',
      padre: sistema,
    })
    const larga = await insertarConId({
      id: 9_000_001,
      level: 'CATEGORY',
      padre: sistema,
    })
    expect(String(larga.id).startsWith(String(corta.id))).toBe(true)
    const hijaDeLaLarga = await insertarConId({
      id: 9_000_002,
      level: 'COURSE',
      padre: larga,
    })

    const destino = await crearContexto({
      level: 'CATEGORY',
      instanceId: instancia(),
      parentId: sistema.id,
    })

    await moverContexto(corta.id, destino.id)

    const largaDespues = await contextRepository.porId(larga.id)
    const hijaDespues = await contextRepository.porId(hijaDeLaLarga.id)
    expect(largaDespues?.path).toBe(larga.path)
    expect(largaDespues?.depth).toBe(larga.depth)
    expect(hijaDespues?.path).toBe(hijaDeLaLarga.path)
    expect(hijaDespues?.depth).toBe(hijaDeLaLarga.depth)
  })

  it('mover al mismo padre no cambia nada', async () => {
    const { subcategoria, curso } = await arbolDeEjemplo()

    const resultado = await moverContexto(curso.id, subcategoria.id)

    expect(resultado.path).toBe(curso.path)
    expect(resultado.depth).toBe(curso.depth)
  })
})

describe('borrar un contexto', () => {
  // REQ-010: «entonces se borran en cascada sus asignaciones de rol,
  // anulaciones y áreas de archivo». Las tres tablas llegan en T-014 y T-016;
  // lo que se verifica aquí es la cascada de la propia jerarquía, que es de
  // donde cuelgan las otras.
  it('se lleva por delante toda su descendencia', async () => {
    const { categoria, subcategoria, curso, actividad } = await arbolDeEjemplo()

    await borrarContexto(categoria.id)

    expect(await contextRepository.porId(categoria.id)).toBeNull()
    expect(await contextRepository.porId(subcategoria.id)).toBeNull()
    expect(await contextRepository.porId(curso.id)).toBeNull()
    expect(await contextRepository.porId(actividad.id)).toBeNull()
  })

  it('no toca lo que cuelga de otra rama', async () => {
    const { sistema, categoria, curso } = await arbolDeEjemplo()
    const otra = await crearContexto({
      level: 'CATEGORY',
      instanceId: instancia(),
      parentId: sistema.id,
    })
    const otroCurso = await crearContexto({
      level: 'COURSE',
      instanceId: instancia(),
      parentId: otra.id,
    })

    await borrarContexto(categoria.id)

    expect(await contextRepository.porId(curso.id)).toBeNull()
    expect(await contextRepository.porId(otroCurso.id)).toMatchObject({ id: otroCurso.id })
  })

  it('la cascada la hace la base de datos, no un recorrido en JavaScript', async () => {
    // Se borra la fila directamente con Prisma, saltándose el servicio: si la
    // cascada estuviera escrita en el servicio, los descendientes quedarían
    // huérfanos apuntando a un contexto que ya no existe.
    const { categoria, actividad } = await arbolDeEjemplo()

    await prisma.context.delete({ where: { id: categoria.id } })

    expect(await contextRepository.porId(actividad.id)).toBeNull()
  })

  it('borrar lo que no existe es un error, no un silencio', async () => {
    await expect(borrarContexto(999_999)).rejects.toMatchObject({ codigo: 'no-encontrado' })
  })
})
