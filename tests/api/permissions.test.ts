import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { applySchema, prepararEntorno, testPrisma } from '../fixtures/database'
import {
  CAPACIDAD_PARA_ANULAR,
  CAPACIDAD_PARA_ASIGNAR,
  PermisoError,
  anular,
  asignarRol,
  porQue,
  puede,
  puedeVarias,
  quitarRol,
} from '~~/server/services/permission.service'
import {
  asegurarContextoDeSistema,
  borrarContexto,
  crearContexto,
  moverContexto,
} from '~~/server/services/context.service'
import { instalarPermisosDelNucleo } from '~~/server/permissions/declarations'
import type { Contexto } from '~~/server/repositories/context.repository'
import { useRedis, cerrarRedis } from '~~/server/utils/redis'
import { usePrisma } from '~~/server/utils/prisma'

/**
 * Los permisos, sobre PostgreSQL y Redis de verdad.
 *
 * Lo pura —la regla de los cuatro valores— ya está probada en
 * `tests/unit/permissions-resolve.test.ts`, con las 64 combinaciones. Aquí
 * se prueba lo que solo se puede probar con las piezas montadas: que la
 * consulta recoge las aportaciones correctas, que la herencia por contexto
 * funciona, que nadie se concede lo que no tiene, y que un cambio llega a
 * todas las réplicas.
 *
 * T-014 · REQ-011 … REQ-014 · ADR-0008 · Riesgo R-005
 */
const prisma = testPrisma()

let siguiente = 1
const instancia = (): number => siguiente++

/** Personas de mentira: la tabla real llega en T-020. */
const ADMINISTRA = 1
const DOCENTE = 2
const ESTUDIANTE = 3
const OTRA_PERSONA = 4

interface Escenario {
  sistema: Contexto
  categoria: Contexto
  curso: Contexto
  actividad: Contexto
  otroCurso: Contexto
}

async function rol(shortname: string): Promise<number> {
  const encontrado = await prisma.role.findUniqueOrThrow({ where: { shortname } })
  return encontrado.id
}

/** Asigna sin pasar por el servicio, para montar el escenario de partida. */
async function asignarDirecto(userId: number, shortname: string, ctx: Contexto): Promise<void> {
  await prisma.roleAssignment.create({
    data: { userId, roleId: await rol(shortname), contextId: ctx.id },
  })
}

async function escenario(): Promise<Escenario> {
  const sistema = await asegurarContextoDeSistema()
  const categoria = await crearContexto({
    level: 'CATEGORY',
    instanceId: instancia(),
    parentId: sistema.id,
  })
  const curso = await crearContexto({
    level: 'COURSE',
    instanceId: instancia(),
    parentId: categoria.id,
  })
  const actividad = await crearContexto({
    level: 'MODULE',
    instanceId: instancia(),
    parentId: curso.id,
  })
  const otroCurso = await crearContexto({
    level: 'COURSE',
    instanceId: instancia(),
    parentId: categoria.id,
  })
  return { sistema, categoria, curso, actividad, otroCurso }
}

beforeAll(async () => {
  applySchema()
  prepararEntorno()
  await useRedis()
    .connect()
    .catch(() => undefined)
})

beforeEach(async () => {
  await prisma.roleOverride.deleteMany()
  await prisma.roleAssignment.deleteMany()
  await prisma.roleCapability.deleteMany()
  await prisma.capability.deleteMany()
  await prisma.role.deleteMany()
  await prisma.context.deleteMany()
  await instalarPermisosDelNucleo()
})

afterAll(async () => {
  await prisma.roleOverride.deleteMany()
  await prisma.roleAssignment.deleteMany()
  await prisma.context.deleteMany()
  await prisma.capability.deleteMany()
  await prisma.role.deleteMany()
  await prisma.$disconnect()
  await cerrarRedis()
})

describe('las capacidades que el propio servicio usa', () => {
  it('existen de verdad, no son una cadena que nadie declaró', async () => {
    // Si alguien renombra una capacidad en las declaraciones y se olvida de
    // la constante, `puede()` devolvería siempre false y nadie podría
    // repartir permisos. Esta prueba de dos líneas lo impide.
    for (const nombre of [CAPACIDAD_PARA_ANULAR, CAPACIDAD_PARA_ASIGNAR]) {
      expect(await prisma.capability.findUnique({ where: { name: nombre } })).not.toBeNull()
    }
  })
})

describe('sin nada asignado', () => {
  it('nadie puede nada', async () => {
    const { curso } = await escenario()
    expect(await puede(ESTUDIANTE, 'core/course:view', curso.id)).toBe(false)
    expect(await puede(ESTUDIANTE, 'core/course:update', curso.id)).toBe(false)
  })

  it('y el motivo lo dice con esas palabras', async () => {
    const { curso } = await escenario()
    const { decision, motivo } = await porQue(ESTUDIANTE, 'core/course:view', curso.id)
    expect(decision).toBe('denegado')
    expect(motivo).toContain('Nadie definió')
  })
})

describe('la herencia hacia abajo (REQ-013)', () => {
  it('un rol en el curso cuenta en una actividad de ese curso', async () => {
    const { curso, actividad } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    expect(await puede(DOCENTE, 'core/course:view', curso.id)).toBe(true)
    expect(await puede(DOCENTE, 'core/course:view', actividad.id)).toBe(true)
  })

  it('un rol en la categoría llega a todos sus cursos', async () => {
    const { categoria, curso, otroCurso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'manager', categoria)

    expect(await puede(ADMINISTRA, 'core/course:update', curso.id)).toBe(true)
    expect(await puede(ADMINISTRA, 'core/course:update', otroCurso.id)).toBe(true)
  })

  it('pero no sube: un rol en el curso no alcanza a la categoría', async () => {
    const { categoria, curso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    expect(await puede(DOCENTE, 'core/course:update', categoria.id)).toBe(false)
  })

  it('ni cruza de rama: un rol en un curso no alcanza al de al lado', async () => {
    const { curso, otroCurso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    expect(await puede(DOCENTE, 'core/course:view', otroCurso.id)).toBe(false)
    expect(await puede(DOCENTE, 'core/course:view', curso.id)).toBe(true)
  })
})

describe('las anulaciones (REQ-014)', () => {
  it('una anulación en la actividad solo cambia ahí', async () => {
    const { curso, actividad } = await escenario()
    await asignarDirecto(ESTUDIANTE, 'student', curso)
    await asignarDirecto(ADMINISTRA, 'manager', curso)

    expect(await puede(ESTUDIANTE, 'core/course:view', actividad.id)).toBe(true)

    await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: actividad.id,
      valor: 'PREVENT',
    })

    expect(await puede(ESTUDIANTE, 'core/course:view', actividad.id)).toBe(false)
    expect(await puede(ESTUDIANTE, 'core/course:view', curso.id)).toBe(true)
  })

  it('una prohibición arriba no se revierte abajo', async () => {
    const { sistema, curso, actividad } = await escenario()
    await asignarDirecto(ESTUDIANTE, 'student', curso)
    await asignarDirecto(ADMINISTRA, 'admin', sistema)

    await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: curso.id,
      valor: 'PROHIBIT',
    })
    await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: actividad.id,
      valor: 'ALLOW',
    })

    expect(await puede(ESTUDIANTE, 'core/course:view', actividad.id)).toBe(false)
    const { motivo } = await porQue(ESTUDIANTE, 'core/course:view', actividad.id)
    expect(motivo).toContain('Prohibido')
  })

  it('un impedimento arriba sí se revierte abajo', async () => {
    const { sistema, curso, actividad } = await escenario()
    await asignarDirecto(ESTUDIANTE, 'student', curso)
    await asignarDirecto(ADMINISTRA, 'admin', sistema)

    await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: curso.id,
      valor: 'PREVENT',
    })
    expect(await puede(ESTUDIANTE, 'core/course:view', actividad.id)).toBe(false)

    await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: actividad.id,
      valor: 'ALLOW',
    })
    expect(await puede(ESTUDIANTE, 'core/course:view', actividad.id)).toBe(true)
  })

  it('no se define una capacidad por encima de su nivel mínimo', async () => {
    const { sistema, curso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'admin', sistema)

    const error = await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: sistema.id,
      valor: 'ALLOW',
    }).catch((e: unknown) => e)
    // core/course:view tiene nivel mínimo COURSE: en el sistema no significa nada.
    expect(error).toBeInstanceOf(PermisoError)
    expect((error as PermisoError).codigo).toBe('nivel-demasiado-alto')

    // En el curso, en cambio, sí.
    await expect(
      anular({
        quienAnula: ADMINISTRA,
        roleId: await rol('student'),
        capacidad: 'core/course:view',
        contextId: curso.id,
        valor: 'ALLOW',
      }),
    ).resolves.toBeUndefined()
  })
})

describe('prevención de escalada de privilegios (REQ-014)', () => {
  it('nadie concede por anulación una capacidad que no tiene', async () => {
    const { curso } = await escenario()
    // Docente: tiene core/role:override, pero NO core/site:config.
    await asignarDirecto(DOCENTE, 'teacher', curso)

    const error = await anular({
      quienAnula: DOCENTE,
      roleId: await rol('student'),
      capacidad: 'core/site:config',
      contextId: curso.id,
      valor: 'ALLOW',
    }).catch((e: unknown) => e)

    expect(error).toBeInstanceOf(PermisoError)
    expect((error as PermisoError).codigo).toBe('escalada-de-privilegios')
  })

  it('no puede ni dársela a sí mismo por la puerta de atrás', async () => {
    const { curso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    await expect(
      anular({
        quienAnula: DOCENTE,
        roleId: await rol('teacher'),
        capacidad: 'core/site:config',
        contextId: curso.id,
        valor: 'ALLOW',
      }),
    ).rejects.toMatchObject({ codigo: 'escalada-de-privilegios' })

    expect(await puede(DOCENTE, 'core/site:config', curso.id)).toBe(false)
  })

  it('pero sí puede QUITAR una capacidad que él no tiene: quitar no escala', async () => {
    const { curso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    await expect(
      anular({
        quienAnula: DOCENTE,
        roleId: await rol('student'),
        capacidad: 'core/site:config',
        contextId: curso.id,
        valor: 'PREVENT',
      }),
    ).resolves.toBeUndefined()
  })

  it('sí concede lo que sí tiene', async () => {
    const { curso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    await expect(
      anular({
        quienAnula: DOCENTE,
        roleId: await rol('student'),
        capacidad: 'core/course:viewHiddenActivities',
        contextId: curso.id,
        valor: 'ALLOW',
      }),
    ).resolves.toBeUndefined()

    await asignarDirecto(ESTUDIANTE, 'student', curso)
    expect(await puede(ESTUDIANTE, 'core/course:viewHiddenActivities', curso.id)).toBe(true)
  })

  it('quien no puede anular, no anula, aunque tenga la capacidad', async () => {
    const { curso } = await escenario()
    // Docente sin edición: ve el curso, pero no tiene core/role:override.
    await asignarDirecto(OTRA_PERSONA, 'teacherreadonly', curso)

    await expect(
      anular({
        quienAnula: OTRA_PERSONA,
        roleId: await rol('student'),
        capacidad: 'core/course:view',
        contextId: curso.id,
        valor: 'PREVENT',
      }),
    ).rejects.toMatchObject({ codigo: 'sin-permiso-para-anular' })
  })
})

describe('asignar roles', () => {
  it('quien no puede asignar, no asigna', async () => {
    const { curso } = await escenario()
    await asignarDirecto(ESTUDIANTE, 'student', curso)

    await expect(
      asignarRol({
        quienAsigna: ESTUDIANTE,
        userId: OTRA_PERSONA,
        roleId: await rol('teacher'),
        contextId: curso.id,
      }),
    ).rejects.toMatchObject({ codigo: 'sin-permiso-para-asignar' })
  })

  it('un rol solo se asigna en los niveles que tiene permitidos (REQ-013)', async () => {
    const { sistema, categoria } = await escenario()
    await asignarDirecto(ADMINISTRA, 'admin', sistema)

    // «teacher» se asigna en curso o módulo, no en una categoría.
    await expect(
      asignarRol({
        quienAsigna: ADMINISTRA,
        userId: DOCENTE,
        roleId: await rol('teacher'),
        contextId: categoria.id,
      }),
    ).rejects.toMatchObject({ codigo: 'nivel-no-asignable' })
  })

  it('asignar y quitar cambian la respuesta inmediatamente', async () => {
    const { sistema, curso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'admin', sistema)

    expect(await puede(DOCENTE, 'core/course:update', curso.id)).toBe(false)

    await asignarRol({
      quienAsigna: ADMINISTRA,
      userId: DOCENTE,
      roleId: await rol('teacher'),
      contextId: curso.id,
    })
    expect(await puede(DOCENTE, 'core/course:update', curso.id)).toBe(true)

    await quitarRol({
      quienAsigna: ADMINISTRA,
      userId: DOCENTE,
      roleId: await rol('teacher'),
      contextId: curso.id,
    })
    expect(await puede(DOCENTE, 'core/course:update', curso.id)).toBe(false)
  })

  it('asignar dos veces lo mismo no es un error', async () => {
    const { sistema, curso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'admin', sistema)
    const entrada = {
      quienAsigna: ADMINISTRA,
      userId: DOCENTE,
      roleId: await rol('teacher'),
      contextId: curso.id,
    }
    await asignarRol(entrada)
    await expect(asignarRol(entrada)).resolves.toBeUndefined()
    expect(await prisma.roleAssignment.count({ where: { userId: DOCENTE } })).toBe(1)
  })
})

describe('la caché se invalida en todas las réplicas', () => {
  it('quitar un rol no deja acceso cacheado', async () => {
    const { sistema, curso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'admin', sistema)
    await asignarRol({
      quienAsigna: ADMINISTRA,
      userId: DOCENTE,
      roleId: await rol('teacher'),
      contextId: curso.id,
    })

    // Primera lectura: resuelve y cachea.
    expect(await puede(DOCENTE, 'core/course:update', curso.id)).toBe(true)
    // Segunda: viene de la caché, y debe seguir diciendo lo mismo.
    expect(await puede(DOCENTE, 'core/course:update', curso.id)).toBe(true)

    await quitarRol({
      quienAsigna: ADMINISTRA,
      userId: DOCENTE,
      roleId: await rol('teacher'),
      contextId: curso.id,
    })

    expect(await puede(DOCENTE, 'core/course:update', curso.id)).toBe(false)
  })

  it('la invalidación es un contador compartido, no un borrado local', async () => {
    const { sistema, curso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'admin', sistema)
    await puede(ADMINISTRA, 'core/course:update', curso.id)

    const antes = await useRedis().get('perm:version')
    await asignarRol({
      quienAsigna: ADMINISTRA,
      userId: DOCENTE,
      roleId: await rol('teacher'),
      contextId: curso.id,
    })
    const despues = await useRedis().get('perm:version')

    // Otra réplica leería este mismo contador y dejaría de encontrar sus
    // claves en el mismo instante. No hace falta avisar a nadie.
    expect(Number(despues)).toBeGreaterThan(Number(antes ?? '0'))
  })

  it('mover un contexto también invalida: la herencia cambió', async () => {
    const { sistema, categoria, curso } = await escenario()
    await asignarDirecto(ADMINISTRA, 'manager', categoria)

    expect(await puede(ADMINISTRA, 'core/course:update', curso.id)).toBe(true)

    const otraCategoria = await crearContexto({
      level: 'CATEGORY',
      instanceId: instancia(),
      parentId: sistema.id,
    })
    await moverContexto(curso.id, otraCategoria.id)

    // Ya no cuelga de la categoría donde tenía el rol.
    expect(await puede(ADMINISTRA, 'core/course:update', curso.id)).toBe(false)
  })

  it('borrar un contexto se lleva sus asignaciones y anulaciones (criterio de T-013)', async () => {
    const { curso, actividad } = await escenario()
    await asignarDirecto(ESTUDIANTE, 'student', actividad)
    await asignarDirecto(ADMINISTRA, 'manager', curso)
    await anular({
      quienAnula: ADMINISTRA,
      roleId: await rol('student'),
      capacidad: 'core/course:view',
      contextId: actividad.id,
      valor: 'PREVENT',
    })

    expect(await prisma.roleAssignment.count({ where: { contextId: actividad.id } })).toBe(1)
    expect(await prisma.roleOverride.count({ where: { contextId: actividad.id } })).toBe(1)

    await borrarContexto(curso.id)

    expect(await prisma.roleAssignment.count({ where: { contextId: actividad.id } })).toBe(0)
    expect(await prisma.roleOverride.count({ where: { contextId: actividad.id } })).toBe(0)
  })
})

describe('resolución en lote', () => {
  it('cincuenta comprobaciones en una sola consulta', async () => {
    const { curso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    // Cincuenta capacidades: las ocho del núcleo más cuarenta y dos que
    // nadie declaró. Preguntar por algo inexistente tiene que denegar, no
    // explotar.
    const declaradas = (await prisma.capability.findMany({ select: { name: true } })).map(
      (c) => c.name,
    )
    const inventadas = Array.from({ length: 50 - declaradas.length }, (_, i) => `core/falsa:${i}`)
    const todas = [...declaradas, ...inventadas]
    expect(todas).toHaveLength(50)

    const consultas = await contandoConsultas(async () => {
      const decisiones = await puedeVarias(DOCENTE, todas, curso.id)
      expect(decisiones.size).toBe(50)
      expect(decisiones.get('core/course:update')).toBe(true)
      expect(decisiones.get('core/site:config')).toBe(false)
      expect(decisiones.get('core/falsa:0')).toBe(false)
    })

    // Una para leer el contexto y una para las aportaciones. Lo que importa
    // del criterio es que no crezca con el número de capacidades: con una
    // sola capacidad serían exactamente las mismas dos.
    expect(consultas.filter((c) => c.includes('role_assignment'))).toHaveLength(1)
    expect(consultas).toHaveLength(2)
  })

  it('y una sola capacidad cuesta exactamente lo mismo', async () => {
    const { curso } = await escenario()
    await asignarDirecto(DOCENTE, 'teacher', curso)

    const consultas = await contandoConsultas(async () => {
      await puedeVarias(DOCENTE, ['core/course:update'], curso.id)
    })
    expect(consultas).toHaveLength(2)
  })
})

/**
 * Cuenta los `SELECT` que Prisma manda mientras corre `tarea`.
 *
 * Mide lo que el criterio de aceptación pide de verdad. Un comentario que
 * diga «esto es una sola consulta» envejece mal; una prueba que las cuenta,
 * no.
 */
let grabando = false
let oyenteInstalado = false
let vistas: string[] = []

async function contandoConsultas(tarea: () => Promise<unknown>): Promise<string[]> {
  // La caché haría que la segunda llamada no consultara nada; para medir hay
  // que partir de frío.
  await useRedis().incr('perm:version')

  // El oyente se instala una sola vez y escribe en un array del módulo, no
  // en uno local. La primera versión capturaba el array de la primera
  // llamada en la clausura y las siguientes medían cero: el oyente seguía
  // llenando el array de la primera.
  if (!oyenteInstalado) {
    usePrisma().$on('query', (evento) => {
      if (!grabando) return
      const sql = evento.query.trimStart().toUpperCase()
      // La consulta de aportaciones empieza por `WITH`, no por `SELECT`: es
      // una expresión común de tabla. Contar solo los `SELECT` la dejaba
      // fuera, que es justo la que había que contar.
      if (sql.startsWith('SELECT') || sql.startsWith('WITH')) vistas.push(evento.query)
    })
    oyenteInstalado = true
  }

  vistas = []
  grabando = true
  try {
    await tarea()
  } finally {
    grabando = false
  }
  return vistas
}
