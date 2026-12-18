import type { ValorDePermiso } from '@aula/core'
import { idsDeLaRuta } from '@aula/core'
import { usePrisma } from '../utils/prisma'

/**
 * Lectura de permisos.
 *
 * Todo lo que hace falta para resolver **cualquier número de capacidades**
 * en un contexto sale de **una sola consulta**. Ese es el requisito de
 * T-014: una página de curso hace decenas de comprobaciones y no puede
 * hacer decenas de viajes a la base de datos.
 *
 * T-014 · REQ-011 … REQ-014 · ADR-0008
 */

/** Una fila de la consulta: un rol dijo esto sobre esta capacidad, aquí. */
export interface FilaDeAportacion {
  readonly capability: string
  readonly profundidad: number
  readonly valor: ValorDePermiso
}

interface FilaCruda {
  capability: string
  profundidad: bigint | number
  valor: string
}

export const permissionRepository = {
  /**
   * Las aportaciones de todos los roles de una persona, para las capacidades
   * pedidas, en la ruta de contextos dada.
   *
   * ## El modelo, en una frase
   *
   * **Cada rol aporta un solo valor por capacidad**, salvo las
   * prohibiciones. El valor es la anulación más profunda que haya en la
   * ruta para ese rol y esa capacidad; si no hay ninguna, el valor por
   * defecto del rol. Y la profundidad de la aportación es la mayor entre la
   * del contexto donde se asignó el rol y la de la anulación que ganó.
   *
   * **Las prohibiciones se emiten además por separado**, porque no están
   * sujetas a especificidad: una anulación más profunda no las revierte.
   * Sin esa salvedad, permitir en la actividad taparía una prohibición
   * puesta en el curso.
   *
   * Esa regla de la profundidad es la que hace que las dos cosas que
   * esperaría quien administra se cumplan a la vez: un rol dado en el curso
   * pesa más que el mismo rol dado en la categoría, y una anulación hecha
   * en la actividad pesa más que el valor por defecto del rol.
   *
   * ## Por qué es SQL a mano
   *
   * Porque la alternativa son tres consultas y un cruce en memoria, y el
   * criterio de aceptación dice «una sola consulta». Se paga con tener que
   * leer SQL; se cobra en que el coste no crece con el número de
   * comprobaciones de la página.
   */
  async aportaciones(entrada: {
    userId: number
    rutaDelContexto: string
    capacidades: readonly string[]
  }): Promise<FilaDeAportacion[]> {
    if (entrada.capacidades.length === 0) return []
    const idsDeContexto = idsDeLaRuta(entrada.rutaDelContexto)

    const filas = await usePrisma().$queryRaw<FilaCruda[]>`
      WITH ruta AS (
        SELECT id, depth FROM context WHERE id = ANY(${idsDeContexto}::int[])
      ),
      asignado AS (
        -- Si un mismo rol está asignado en varios puntos de la ruta, manda
        -- el más profundo: es la asignación más específica.
        SELECT ra.role_id, MAX(ru.depth) AS depth_asignacion
        FROM role_assignment ra
        JOIN ruta ru ON ru.id = ra.context_id
        WHERE ra.user_id = ${entrada.userId}::int
        GROUP BY ra.role_id
      ),
      pedidas AS (
        SELECT id, name FROM capability WHERE name = ANY(${[...entrada.capacidades]}::text[])
      ),
      anulacion AS (
        -- La anulación más profunda de la ruta para cada par (rol, capacidad).
        SELECT DISTINCT ON (ro.role_id, ro.capability_id)
               ro.role_id, ro.capability_id, ro.value, ru.depth
        FROM role_override ro
        JOIN ruta ru ON ru.id = ro.context_id
        JOIN asignado a ON a.role_id = ro.role_id
        JOIN pedidas p ON p.id = ro.capability_id
        ORDER BY ro.role_id, ro.capability_id, ru.depth DESC
      )
      SELECT p.name AS capability,
             GREATEST(a.depth_asignacion, COALESCE(an.depth, 0)) AS profundidad,
             COALESCE(an.value, rc.value)::text AS valor
      FROM asignado a
      CROSS JOIN pedidas p
      LEFT JOIN role_capability rc ON rc.role_id = a.role_id AND rc.capability_id = p.id
      LEFT JOIN anulacion an ON an.role_id = a.role_id AND an.capability_id = p.id
      WHERE rc.value IS NOT NULL OR an.value IS NOT NULL

      UNION ALL

      -- Las prohibiciones van aparte, y esta es la parte que cuesta ver.
      --
      -- Arriba, cada rol aporta **un** valor: el más específico. Si eso
      -- fuera todo, una anulación de «permitir» en la actividad taparía una
      -- prohibición puesta en el curso, porque la actividad es más
      -- específica. Y una prohibición no se tapa: ese es justo su sentido.
      --
      -- Así que toda prohibición de la ruta se emite además por su cuenta.
      -- resolver() corta en cuanto ve una, de modo que las filas repetidas
      -- no cambian nada y la que importa no se pierde.
      SELECT p.name AS capability, ru.depth AS profundidad, 'PROHIBIT' AS valor
      FROM role_override ro
      JOIN ruta ru ON ru.id = ro.context_id
      JOIN asignado a ON a.role_id = ro.role_id
      JOIN pedidas p ON p.id = ro.capability_id
      WHERE ro.value = 'PROHIBIT'

      UNION ALL

      -- Y lo mismo si la prohibición es el valor por defecto del rol: una
      -- anulación más profunda tampoco la revierte.
      SELECT p.name AS capability, a.depth_asignacion AS profundidad, 'PROHIBIT' AS valor
      FROM asignado a
      JOIN role_capability rc ON rc.role_id = a.role_id
      JOIN pedidas p ON p.id = rc.capability_id
      WHERE rc.value = 'PROHIBIT'
    `

    return filas.map((fila) => ({
      capability: fila.capability,
      profundidad: Number(fila.profundidad),
      valor: fila.valor as ValorDePermiso,
    }))
  },

  async capacidadPorNombre(name: string): Promise<{ id: number; name: string } | null> {
    return usePrisma().capability.findUnique({ where: { name }, select: { id: true, name: true } })
  },

  async rolPorId(id: number): Promise<{ id: number; shortname: string } | null> {
    return usePrisma().role.findUnique({ where: { id }, select: { id: true, shortname: true } })
  },
}
