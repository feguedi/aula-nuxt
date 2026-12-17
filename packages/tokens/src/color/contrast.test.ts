/**
 * La garantía del análisis de color.
 *
 * T-030 pide que el contraste se verifique «par por par con una prueba
 * automática, no a ojo». Esto es esa prueba: recorre todos los pares que
 * `tokens-semanticos.ts` declara válidos, en los dos temas, y falla con el
 * número exacto si alguno deja de llegar a su umbral.
 *
 * Si un par falla aquí, la respuesta NO es bajar el umbral ni retocar la
 * paleta institucional: es reasignar el token semántico a otra variante de
 * la misma rampa y actualizar `docs/02-architecture/contraste-paleta.md`.
 */

import { describe, expect, it } from 'vitest'
import {
  UMBRALES,
  aCanales,
  luminanciaRelativa,
  razonDeContraste,
  razonPublicada,
} from './contrast.js'
import { GRADOS, rampas, todosLosPrimitivos, valor } from './palette.js'
import { type Tema, paresDeclarados, primitivoDe, tokensSemanticos } from './tokens-semanticos.js'

const TEMAS: readonly Tema[] = ['claro', 'oscuro']

describe('razón de contraste de WCAG 2.1', () => {
  it('da 21:1 entre negro y blanco', () => {
    expect(razonDeContraste('#000000', '#ffffff')).toBeCloseTo(21, 10)
  })

  it('da 1:1 de un color consigo mismo', () => {
    expect(razonDeContraste('#ff6e00', '#ff6e00')).toBeCloseTo(1, 10)
  })

  it('es simétrica', () => {
    expect(razonDeContraste('#006ebf', '#ffffff')).toBeCloseTo(
      razonDeContraste('#ffffff', '#006ebf'),
      12,
    )
  })

  it('coincide con los valores de referencia de WCAG', () => {
    // #767676 sobre blanco es el gris más claro que todavía llega a 4.5:1;
    // es el ejemplo que usan las propias técnicas de WCAG.
    expect(razonDeContraste('#767676', '#ffffff')).toBeGreaterThanOrEqual(4.5)
    expect(razonDeContraste('#777777', '#ffffff')).toBeLessThan(4.5)
  })

  it('reconoce el codo de la linealización', () => {
    // 0.03928 * 255 ≈ 10: por debajo la curva es lineal, por encima potencial.
    expect(luminanciaRelativa('#000000')).toBe(0)
    expect(luminanciaRelativa('#ffffff')).toBeCloseTo(1, 12)
  })

  it('rechaza lo que no es un color de seis dígitos', () => {
    expect(() => aCanales('#fff' as `#${string}`)).toThrow()
    expect(() => aCanales('ff6e00' as `#${string}`)).toThrow()
  })

  it('publica la razón truncada, nunca redondeada hacia arriba', () => {
    // Un par que ronda el umbral no puede presentarse como si lo alcanzara.
    const r = razonDeContraste('#cc5800', '#ffffff')
    expect(razonPublicada('#cc5800', '#ffffff')).toBeLessThanOrEqual(r)
  })
})

describe('paleta institucional', () => {
  it('conserva intactos los anclajes de marca', () => {
    expect(rampas['naranja-claro'][500]).toBe('#ff6e00')
    expect(rampas['naranja-oscuro'][500]).toBe('#e9511d')
    expect(rampas['azul-claro'][600]).toBe('#006ebf')
    expect(rampas['azul-oscuro'][800]).toBe('#004a87')
    expect(rampas.gris[100]).toBe('#f6f6f6')
  })

  it('tiene los once grados en cada rampa, todos en formato de seis dígitos', () => {
    for (const [nombre, rampa] of Object.entries(rampas)) {
      for (const grado of GRADOS) {
        expect(rampa[grado], `${nombre}-${grado}`).toMatch(/^#[0-9a-f]{6}$/)
      }
    }
  })

  it('tiene rampas monótonas: cada grado es más oscuro que el anterior', () => {
    for (const [nombre, rampa] of Object.entries(rampas)) {
      for (let i = 1; i < GRADOS.length; i += 1) {
        const anterior = GRADOS[i - 1]
        const actual = GRADOS[i]
        if (anterior === undefined || actual === undefined) continue
        expect(
          luminanciaRelativa(rampa[actual]),
          `${nombre}: el grado ${actual} debería ser más oscuro que el ${anterior}`,
        ).toBeLessThan(luminanciaRelativa(rampa[anterior]))
      }
    }
  })

  it('resuelve todos los primitivos por nombre', () => {
    for (const primitivo of todosLosPrimitivos()) {
      expect(valor(primitivo), primitivo).toMatch(/^#[0-9a-f]{6}$/)
    }
  })
})

describe('tokens semánticos', () => {
  it('asigna a cada token un primitivo existente en los dos temas', () => {
    for (const [nombre, token] of Object.entries(tokensSemanticos)) {
      for (const tema of TEMAS) {
        expect(() => valor(token[tema]), `${nombre} / ${tema}`).not.toThrow()
      }
    }
  })

  it('cambia de tema reasignando: ningún token comparte los dos extremos por error', () => {
    // `fondo` y `texto-primario` tienen que invertirse entre temas; si alguien
    // los deja iguales, el tema oscuro deja de serlo.
    expect(primitivoDe('fondo', 'claro')).not.toBe(primitivoDe('fondo', 'oscuro'))
    expect(primitivoDe('texto-primario', 'claro')).not.toBe(primitivoDe('texto-primario', 'oscuro'))
  })
})

describe('contraste de los pares declarados', () => {
  for (const tema of TEMAS) {
    for (const par of paresDeclarados) {
      if (par.soloTema !== undefined && par.soloTema !== tema) continue

      const umbral = UMBRALES[par.uso]
      const titulo = `[${tema}] ${par.primerPlano} sobre ${par.fondo} ≥ ${umbral}:1`

      it(titulo, () => {
        const primerPlano = valor(primitivoDe(par.primerPlano, tema))
        const fondo = valor(primitivoDe(par.fondo, tema))
        const razon = razonDeContraste(primerPlano, fondo)
        expect(
          razon,
          `${primerPlano} sobre ${fondo} da ${razonPublicada(primerPlano, fondo).toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(umbral)
      })
    }
  }

  it('declara al menos un par para cada uso', () => {
    const usos = new Set(paresDeclarados.map((par) => par.uso))
    expect(usos.has('textoNormal')).toBe(true)
    expect(usos.has('noTextual')).toBe(true)
  })
})
