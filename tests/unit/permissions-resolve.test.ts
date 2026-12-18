import { describe, expect, it } from 'vitest'
import type { Aportacion, Decision, ValorDePermiso } from '@aula/core'
import { VALORES_DE_PERMISO, explicar, permite, resolver } from '@aula/core'

/**
 * La resolución de capacidades, con todas las combinaciones.
 *
 * REQ-012 pide «una batería de pruebas de tabla que cubre las combinaciones
 * de los cuatro valores en tres niveles». Son 4³ = 64, y están todas.
 *
 * La expectativa **no** se calcula con `resolver`, que es lo que se está
 * probando. Se calcula con una implementación de referencia escrita al
 * revés —recorriendo de la hoja hacia la raíz en lugar de acumular— para
 * que un mismo error de razonamiento no esté en los dos lados.
 *
 * T-014 · REQ-012 · ADR-0008 · Riesgo R-005
 */

/** Sistema, curso, módulo: las tres profundidades de la tabla. */
const SISTEMA = 1
const CURSO = 2
const MODULO = 3

/**
 * Implementación de referencia: mira de la hoja hacia la raíz y se queda con
 * lo primero que diga algo. Solo vale para un valor por nivel, que es
 * exactamente el caso de la tabla.
 */
function referencia(niveles: readonly ValorDePermiso[]): Decision {
  if (niveles.includes('PROHIBIT')) return 'denegado'
  for (let i = niveles.length - 1; i >= 0; i--) {
    if (niveles[i] === 'ALLOW') return 'permitido'
    if (niveles[i] === 'PREVENT') return 'denegado'
  }
  return 'denegado'
}

function aportaciones(niveles: readonly ValorDePermiso[]): Aportacion[] {
  return niveles.map((valor, i) => ({ profundidad: i + 1, valor }))
}

const TODAS: ValorDePermiso[][] = VALORES_DE_PERMISO.flatMap((sistema) =>
  VALORES_DE_PERMISO.flatMap((curso) =>
    VALORES_DE_PERMISO.map((modulo) => [sistema, curso, modulo]),
  ),
)

describe('las 64 combinaciones de cuatro valores en tres niveles', () => {
  it('son exactamente 64', () => {
    expect(TODAS).toHaveLength(64)
  })

  it.each(TODAS.map((n) => ({ sistema: n[0], curso: n[1], modulo: n[2], niveles: n })))(
    'sistema=$sistema curso=$curso modulo=$modulo',
    ({ niveles }) => {
      expect(resolver(aportaciones(niveles))).toBe(referencia(niveles))
    },
  )

  it('el orden en que llegan las aportaciones no cambia la decisión', () => {
    for (const niveles of TODAS) {
      const normales = aportaciones(niveles)
      const alReves = [...normales].reverse()
      expect(resolver(alReves)).toBe(resolver(normales))
    }
  })
})

describe('los criterios de aceptación de REQ-012, uno a uno', () => {
  it('permitir en el curso e impedir en el módulo → denegar', () => {
    expect(
      resolver([
        { profundidad: CURSO, valor: 'ALLOW' },
        { profundidad: MODULO, valor: 'PREVENT' },
      ]),
    ).toBe('denegado')
  })

  it('prohibir en el sistema y permitir en el curso → denegar', () => {
    expect(
      resolver([
        { profundidad: SISTEMA, valor: 'PROHIBIT' },
        { profundidad: CURSO, valor: 'ALLOW' },
      ]),
    ).toBe('denegado')
  })

  it('ningún valor en toda la ruta → denegar', () => {
    expect(resolver([])).toBe('denegado')
    expect(
      resolver([
        { profundidad: SISTEMA, valor: 'NOT_SET' },
        { profundidad: CURSO, valor: 'NOT_SET' },
        { profundidad: MODULO, valor: 'NOT_SET' },
      ]),
    ).toBe('denegado')
  })
})

describe('prohibir es definitivo', () => {
  it.each([SISTEMA, CURSO, MODULO])(
    'prohibido a profundidad %i, permitido en todas las demás → denegado',
    (profundidadProhibida) => {
      const lista: Aportacion[] = [SISTEMA, CURSO, MODULO].map((profundidad) => ({
        profundidad,
        valor: profundidad === profundidadProhibida ? 'PROHIBIT' : 'ALLOW',
      }))
      expect(resolver(lista)).toBe('denegado')
    },
  )

  it('ni con una anulación de permitir más profunda en el mismo contexto', () => {
    expect(
      resolver([
        { profundidad: SISTEMA, valor: 'PROHIBIT' },
        { profundidad: MODULO, valor: 'ALLOW' },
        { profundidad: MODULO, valor: 'ALLOW' },
      ]),
    ).toBe('denegado')
  })

  it('impedir, en cambio, sí se revierte más abajo', () => {
    expect(
      resolver([
        { profundidad: SISTEMA, valor: 'PREVENT' },
        { profundidad: MODULO, valor: 'ALLOW' },
      ]),
    ).toBe('permitido')
  })
})

describe('a igual profundidad gana lo más restrictivo', () => {
  it('permitir e impedir en el mismo contexto → denegar', () => {
    expect(
      resolver([
        { profundidad: CURSO, valor: 'ALLOW' },
        { profundidad: CURSO, valor: 'PREVENT' },
      ]),
    ).toBe('denegado')
  })

  it('y la decisión se queda en ese nivel; no cae al de arriba', () => {
    // Esta es la diferencia con Moodle, que suma y haría caer la decisión al
    // sistema, donde está permitido. Aquí «alguien lo impidió en el curso»
    // significa denegado en el curso.
    expect(
      resolver([
        { profundidad: SISTEMA, valor: 'ALLOW' },
        { profundidad: CURSO, valor: 'ALLOW' },
        { profundidad: CURSO, valor: 'PREVENT' },
      ]),
    ).toBe('denegado')
  })

  it('dos permisos y ningún impedimento → permitir', () => {
    expect(
      resolver([
        { profundidad: CURSO, valor: 'ALLOW' },
        { profundidad: CURSO, valor: 'ALLOW' },
      ]),
    ).toBe('permitido')
  })

  it('no definido no cuenta como aportación en su nivel', () => {
    expect(
      resolver([
        { profundidad: CURSO, valor: 'ALLOW' },
        { profundidad: MODULO, valor: 'NOT_SET' },
      ]),
    ).toBe('permitido')
  })
})

describe('permite()', () => {
  it('es el mismo resultado en forma de booleano', () => {
    expect(permite([{ profundidad: CURSO, valor: 'ALLOW' }])).toBe(true)
    expect(permite([{ profundidad: CURSO, valor: 'PREVENT' }])).toBe(false)
    expect(permite([])).toBe(false)
  })
})

describe('explicar()', () => {
  it('nunca contradice a resolver, en ninguna de las 64 combinaciones', () => {
    for (const niveles of TODAS) {
      const lista = aportaciones(niveles)
      expect(explicar(lista).decision).toBe(resolver(lista))
    }
  })

  it('dice que fue una prohibición, y a qué profundidad', () => {
    const { decision, motivo } = explicar([
      { profundidad: SISTEMA, valor: 'PROHIBIT' },
      { profundidad: MODULO, valor: 'ALLOW' },
    ])
    expect(decision).toBe('denegado')
    expect(motivo).toContain('Prohibido')
    expect(motivo).toContain('1')
  })

  it('distingue «nadie lo definió» de «alguien lo impidió»', () => {
    expect(explicar([]).motivo).toContain('Nadie definió')
    expect(explicar([{ profundidad: CURSO, valor: 'PREVENT' }]).motivo).toContain('Impedido')
  })
})
