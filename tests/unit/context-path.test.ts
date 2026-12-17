import { describe, expect, it } from 'vitest'
import {
  admitePadre,
  esDescendiente,
  esNivelDeContexto,
  esNivelRaiz,
  esRutaValida,
  idsDeLaRuta,
  idsDeLosAncestros,
  padresPermitidos,
  patronDeSubarbol,
  profundidadDeLaRuta,
  rutaHija,
  rutaRaiz,
} from '@aula/core'
import type { NivelDeContexto } from '@aula/core'

/**
 * Lógica pura de la jerarquía de contextos. Sin base de datos: esto decide
 * qué cuelga de qué y cómo se escribe una ruta, y si está mal, todo lo que
 * venga encima estará mal sin avisar.
 *
 * T-013 · REQ-010
 */

describe('la forma de una ruta', () => {
  it('se construye desde la raíz hacia abajo', () => {
    const sistema = rutaRaiz(1)
    const categoria = rutaHija(sistema, 4)
    const curso = rutaHija(categoria, 9)
    expect(sistema).toBe('/1/')
    expect(categoria).toBe('/1/4/')
    expect(curso).toBe('/1/4/9/')
  })

  it.each([
    { ruta: '/1/', valida: true, porque: 'solo el sistema' },
    { ruta: '/1/4/9/', valida: true, porque: 'tres niveles' },
    { ruta: '/1/4/9', valida: false, porque: 'le falta la barra final' },
    { ruta: '1/4/9/', valida: false, porque: 'le falta la barra inicial' },
    { ruta: '/0/4/', valida: false, porque: 'ningún identificador es 0' },
    { ruta: '//', valida: false, porque: 'está vacía' },
    { ruta: '/1/a/', valida: false, porque: 'lleva algo que no es un número' },
    { ruta: '/1/%/', valida: false, porque: 'lleva un comodín de LIKE' },
  ])('«$ruta» válida: $valida, porque $porque', ({ ruta, valida }) => {
    expect(esRutaValida(ruta)).toBe(valida)
  })

  it('nunca contiene los comodines de LIKE, que es lo que permite no escaparla', () => {
    const ruta = rutaHija(rutaHija(rutaRaiz(1), 40), 900)
    expect(ruta).toBe('/1/40/900/')
    expect(ruta).not.toMatch(/[%_]/)
  })
})

describe('lo que se lee de una ruta', () => {
  it('devuelve los identificadores de la raíz a la hoja', () => {
    expect(idsDeLaRuta('/1/4/9/')).toEqual([1, 4, 9])
  })

  it('los ancestros excluyen al propio contexto', () => {
    expect(idsDeLosAncestros('/1/4/9/')).toEqual([1, 4])
  })

  it('la raíz no tiene ancestros', () => {
    expect(idsDeLosAncestros('/1/')).toEqual([])
  })

  it('el sistema está a profundidad 1', () => {
    expect(profundidadDeLaRuta('/1/')).toBe(1)
    expect(profundidadDeLaRuta('/1/4/9/')).toBe(3)
  })
})

describe('quién desciende de quién', () => {
  it('un contexto no es descendiente de sí mismo', () => {
    expect(esDescendiente('/1/4/', '/1/4/')).toBe(false)
  })

  it('reconoce a un descendiente lejano', () => {
    expect(esDescendiente('/1/4/9/77/', '/1/4/')).toBe(true)
  })

  it('no confunde /1/4/ con /1/40/, que es la razón de la barra final', () => {
    expect(esDescendiente('/1/40/', '/1/4/')).toBe(false)
    expect(patronDeSubarbol('/1/4/')).toBe('/1/4/%')
  })

  it('no considera descendiente a un ancestro', () => {
    expect(esDescendiente('/1/', '/1/4/')).toBe(false)
  })
})

describe('quién puede colgar de quién', () => {
  it('el sistema es la única raíz', () => {
    expect(esNivelRaiz('SYSTEM')).toBe(true)
    for (const nivel of ['CATEGORY', 'COURSE', 'MODULE', 'USER', 'BLOCK'] as const) {
      expect(esNivelRaiz(nivel)).toBe(false)
    }
  })

  it.each([
    ['CATEGORY', 'SYSTEM', true],
    ['CATEGORY', 'CATEGORY', true],
    ['CATEGORY', 'COURSE', false],
    ['COURSE', 'CATEGORY', true],
    ['COURSE', 'SYSTEM', false],
    ['COURSE', 'COURSE', false],
    ['MODULE', 'COURSE', true],
    ['MODULE', 'CATEGORY', false],
    ['MODULE', 'MODULE', false],
    ['USER', 'SYSTEM', true],
    ['USER', 'COURSE', false],
    ['BLOCK', 'SYSTEM', true],
    ['BLOCK', 'COURSE', true],
    ['BLOCK', 'MODULE', true],
    ['BLOCK', 'USER', false],
    ['BLOCK', 'BLOCK', false],
  ] as const)('%s dentro de %s: %s', (hijo, padre, esperado) => {
    expect(admitePadre(hijo, padre)).toBe(esperado)
  })

  it('un curso solo cuelga de una categoría', () => {
    expect(padresPermitidos('COURSE')).toEqual(['CATEGORY'])
  })

  it('reconoce los niveles que existen y rechaza los que no', () => {
    expect(esNivelDeContexto('COURSE')).toBe(true)
    expect(esNivelDeContexto('ACTIVIDAD')).toBe(false)
    const nivel: string = 'MODULE'
    if (esNivelDeContexto(nivel)) {
      const estrechado: NivelDeContexto = nivel
      expect(estrechado).toBe('MODULE')
    }
  })
})
