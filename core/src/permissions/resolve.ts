import type { ValorDePermiso } from './values'

/**
 * La resolución de una capacidad.
 *
 * Esto es lo más importante del proyecto y es, a la vez, una función pura de
 * veinte líneas. Esa es la intención: la decisión de si alguien puede hacer
 * algo no depende de la base de datos, ni de la petición, ni de la caché.
 * Depende de una lista de aportaciones, y se puede probar exhaustivamente
 * sin levantar nada.
 *
 * REQ-012 · ADR-0008 · Riesgo R-005
 */

/**
 * Una aportación a la decisión: un rol dijo algo sobre esta capacidad, a
 * esta profundidad de la jerarquía de contextos.
 *
 * `profundidad` es la del contexto donde está **definido** el valor, no
 * donde se asignó el rol. Un rol asignado en la categoría cuyo valor se
 * anula en el módulo aporta a la profundidad del módulo.
 */
export interface Aportacion {
  readonly profundidad: number
  readonly valor: ValorDePermiso
}

export type Decision = 'permitido' | 'denegado'

/**
 * Resuelve una capacidad a partir de todas las aportaciones de la ruta.
 *
 * ## La regla
 *
 * 1. **`PROHIBIT` en cualquier nivel deniega**, y no hay nada por debajo que
 *    lo revierta. Es lo único que no admite discusión.
 * 2. Si no hay `PROHIBIT`, manda **la profundidad mayor** que diga algo.
 *    `NOT_SET` no dice nada: no cuenta como aportación.
 * 3. **A igual profundidad, gana lo más restrictivo**: si un rol permite y
 *    otro impide en el mismo contexto, deniega.
 * 4. Si nadie dijo nada en toda la ruta, **deniega**. No hay permiso por
 *    omisión.
 *
 * ## Dónde se aparta de Moodle, y por qué
 *
 * Moodle guarda los valores como números (−1000, −1, 0, 1) y los **suma**
 * dentro de cada nivel. Un `permitir` y un `impedir` en el mismo contexto
 * dan cero, es decir «no definido», y la decisión **cae al nivel de arriba**.
 *
 * Aquí no. A igual profundidad gana lo restrictivo y la decisión se queda en
 * ese nivel. La razón no es técnica, es de explicabilidad: con la suma,
 * quitarle a alguien un permiso en un curso puede **concedérselo** si arriba
 * estaba permitido, y eso es imposible de explicar a quien administra. Con
 * esta regla, «alguien lo impidió aquí» significa siempre que está denegado
 * aquí.
 *
 * La consecuencia que hay que aceptar: una persona que sea a la vez docente
 * y estudiante en el mismo curso se queda con lo que el rol más restrictivo
 * diga. Es poco frecuente y es el lado seguro del error.
 */
export function resolver(aportaciones: readonly Aportacion[]): Decision {
  let profundidadMayor = -1
  let permiteEnEsaProfundidad = false
  let impideEnEsaProfundidad = false

  for (const aportacion of aportaciones) {
    if (aportacion.valor === 'PROHIBIT') return 'denegado'
    if (aportacion.valor === 'NOT_SET') continue

    if (aportacion.profundidad > profundidadMayor) {
      profundidadMayor = aportacion.profundidad
      permiteEnEsaProfundidad = aportacion.valor === 'ALLOW'
      impideEnEsaProfundidad = aportacion.valor === 'PREVENT'
    } else if (aportacion.profundidad === profundidadMayor) {
      permiteEnEsaProfundidad ||= aportacion.valor === 'ALLOW'
      impideEnEsaProfundidad ||= aportacion.valor === 'PREVENT'
    }
  }

  if (impideEnEsaProfundidad) return 'denegado'
  return permiteEnEsaProfundidad ? 'permitido' : 'denegado'
}

/** Atajo legible: `resolver(...) === 'permitido'`. */
export function permite(aportaciones: readonly Aportacion[]): boolean {
  return resolver(aportaciones) === 'permitido'
}

/**
 * Explica la decisión: qué aportación mandó y por qué.
 *
 * Existe para REQ-016 («pantalla que explica, para una persona y un
 * contexto, por qué tiene o no tiene una capacidad»), que es de la segunda
 * oleada. Se escribe ahora porque la explicación tiene que salir del **mismo
 * recorrido** que la decisión: una explicación calculada aparte acaba
 * mintiendo el día que las dos se desincronizan.
 */
export function explicar(aportaciones: readonly Aportacion[]): {
  decision: Decision
  motivo: string
} {
  const prohibicion = aportaciones.find((a) => a.valor === 'PROHIBIT')
  if (prohibicion) {
    return {
      decision: 'denegado',
      motivo: `Prohibido a profundidad ${prohibicion.profundidad}. Una prohibición no se revierte en ningún nivel inferior.`,
    }
  }

  const dichas = aportaciones.filter((a) => a.valor !== 'NOT_SET')
  if (dichas.length === 0) {
    return {
      decision: 'denegado',
      motivo:
        'Nadie definió esta capacidad en toda la ruta de contextos. Sin definición, se deniega.',
    }
  }

  const profundidadMayor = Math.max(...dichas.map((a) => a.profundidad))
  const enEsaProfundidad = dichas.filter((a) => a.profundidad === profundidadMayor)
  const impide = enEsaProfundidad.some((a) => a.valor === 'PREVENT')

  if (impide) {
    return {
      decision: 'denegado',
      motivo: `Impedido a profundidad ${profundidadMayor}, que es el nivel más específico que dice algo. A igual profundidad gana lo más restrictivo.`,
    }
  }

  return {
    decision: 'permitido',
    motivo: `Permitido a profundidad ${profundidadMayor}, que es el nivel más específico que dice algo.`,
  }
}
