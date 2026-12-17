import type { NivelDeContexto } from '@aula/core'
import { patronDeSubarbol, rutaHija, rutaRaiz } from '@aula/core'
import { usePrisma } from '../utils/prisma'

/**
 * Acceso a la tabla de contextos.
 *
 * Aquí no se decide nada: las reglas de quién cuelga de quién están en el
 * servicio. Esto solo sabe leer y escribir filas, y hacerlo dentro de una
 * transacción cuando la operación toca más de una.
 *
 * T-013 · REQ-010 · ADR-0008
 */

export interface Contexto {
  readonly id: number
  readonly level: NivelDeContexto
  readonly instanceId: number
  readonly parentId: number | null
  readonly path: string
  readonly depth: number
}

const CAMPOS = {
  id: true,
  level: true,
  instanceId: true,
  parentId: true,
  path: true,
  depth: true,
} as const

export const contextRepository = {
  async porId(id: number): Promise<Contexto | null> {
    return usePrisma().context.findUnique({ where: { id }, select: CAMPOS })
  },

  async porInstancia(level: NivelDeContexto, instanceId: number): Promise<Contexto | null> {
    return usePrisma().context.findUnique({
      where: { level_instanceId: { level, instanceId } },
      select: CAMPOS,
    })
  },

  async porIds(ids: readonly number[]): Promise<Contexto[]> {
    if (ids.length === 0) return []
    return usePrisma().context.findMany({
      where: { id: { in: [...ids] } },
      select: CAMPOS,
    })
  },

  /**
   * Inserta un contexto y escribe su ruta en la misma transacción.
   *
   * La ruta no se puede calcular antes de insertar, porque contiene el
   * identificador que asigna la base de datos. De ahí los dos pasos; de ahí
   * también que vayan en una transacción: un contexto con la ruta a medias
   * es un agujero de permisos, no una fila incompleta.
   */
  async insertar(entrada: {
    level: NivelDeContexto
    instanceId: number
    padre: Contexto | null
  }): Promise<Contexto> {
    return usePrisma().$transaction(async (tx) => {
      const creado = await tx.context.create({
        data: {
          level: entrada.level,
          instanceId: entrada.instanceId,
          parentId: entrada.padre?.id ?? null,
          path: '',
          depth: 0,
        },
        select: { id: true },
      })
      const path = entrada.padre ? rutaHija(entrada.padre.path, creado.id) : rutaRaiz(creado.id)
      const depth = entrada.padre ? entrada.padre.depth + 1 : 1
      return tx.context.update({ where: { id: creado.id }, data: { path, depth }, select: CAMPOS })
    })
  },

  /**
   * Recoloca un contexto y **todo su subárbol** en una sola sentencia.
   *
   * La alternativa —recorrer los descendientes y actualizarlos uno a uno—
   * es correcta y es una bomba de relojería: mover una categoría con 2 000
   * cursos serían 2 000 viajes a la base de datos dentro de una transacción
   * abierta. Aquí se reescribe el prefijo de la ruta con `substring`, de
   * modo que el coste no depende del tamaño del subárbol.
   *
   * Los `::int` no son adorno: Prisma manda los números de JavaScript como
   * `bigint`, y PostgreSQL no tiene `substring(varchar, bigint)` ni deja
   * guardar un `bigint` en una columna `int`. Sin el molde, esto falla al
   * ejecutarse, no al compilar.
   *
   * El patrón `LIKE` no se escapa porque una ruta solo contiene dígitos y
   * barras: nunca lleva `%` ni `_`. Esa garantía la da `core/context/path.ts`
   * y es la razón de que las rutas no sean texto libre.
   */
  async recolocarSubarbol(entrada: {
    id: number
    rutaVieja: string
    rutaNueva: string
    desplazamiento: number
    nuevoPadreId: number
  }): Promise<void> {
    const prisma = usePrisma()
    const desde = entrada.rutaVieja.length + 1
    await prisma.$transaction([
      prisma.$executeRaw`
        UPDATE context
        SET path  = ${entrada.rutaNueva} || substring(path from ${desde}::int),
            depth = depth + ${entrada.desplazamiento}::int
        WHERE path LIKE ${patronDeSubarbol(entrada.rutaVieja)}
      `,
      prisma.context.update({
        where: { id: entrada.id },
        data: { parentId: entrada.nuevoPadreId },
      }),
    ])
  },

  /**
   * Borra un contexto. Sus descendientes caen con él por la clave ajena
   * (`onDelete: Cascade`), y con ellos las asignaciones de rol, las
   * anulaciones y las áreas de archivo que cuelguen de cada uno, cuando esas
   * tablas existan (T-014 y T-016).
   */
  async borrar(id: number): Promise<void> {
    await usePrisma().context.delete({ where: { id } })
  },

  /** Cuántos contextos cuelgan de este, sin contarlo a él. */
  async contarDescendientes(ruta: string): Promise<number> {
    const total = await usePrisma().context.count({
      where: { path: { startsWith: ruta }, NOT: { path: ruta } },
    })
    return total
  },

  /** El subárbol completo, el propio contexto incluido, de la raíz a la hoja. */
  async subarbol(ruta: string): Promise<Contexto[]> {
    return usePrisma().context.findMany({
      where: { path: { startsWith: ruta } },
      orderBy: { path: 'asc' },
      select: CAMPOS,
    })
  },
}
