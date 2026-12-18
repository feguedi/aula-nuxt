import { describe, expect, it } from 'vitest'
import {
  ExpresionInvalida,
  ZONA,
  esExpresionValida,
  proximaEjecucion,
  proximasEjecuciones,
} from '@aula/core'

/**
 * El calendario de las tareas (REQ-082).
 *
 * El cálculo lo hace `cron-parser`. Lo que se prueba aquí no es su
 * aritmética, sino **el contrato con el que lo usamos**: que la zona sea UTC
 * y no la del servidor, que el siguiente momento sea estrictamente posterior,
 * y que una expresión ilegible dé un error con el texto de la expresión
 * dentro. Eso último importa más de lo que parece: el calendario de una tarea
 * lo escribe una persona en un manifiesto, y el error tiene que decirle cuál.
 */

const UNA_HORA = 60 * 60_000

describe('esExpresionValida', () => {
  it.each(['* * * * *', '0 * * * *', '30 3 * * *', '*/5 * * * *', '0 0 1 * *', '0 9 * * 1-5'])(
    'admite «%s»',
    (expresion) => {
      expect(esExpresionValida(expresion)).toBe(true)
    },
  )

  it.each([
    ['', 'la cadena vacía'],
    ['todos los días', 'lenguaje natural'],
    ['* * *', 'solo tres campos: cron-parser los rellenaría en silencio'],
    ['* * * *', 'cuatro campos'],
    ['*/30 * * * * *', 'seis campos: segundos, que el planificador no puede cumplir'],
    ['99 * * * *', 'minuto 99'],
    ['* 25 * * *', 'hora 25'],
  ])('rechaza «%s» (%s)', (expresion, _porque) => {
    expect(esExpresionValida(expresion)).toBe(false)
  })

  it('y las que rechaza también fallan al calcular, no solo al validar', () => {
    // Si `esExpresionValida` dijera que no y `proximaEjecucion` siguiera
    // adelante, bastaría con saltarse la validación para colar un calendario
    // inventado. Las dos puertas tienen que estar cerradas.
    for (const mala of ['', '* * *', '*/30 * * * * *']) {
      expect(() => proximaEjecucion(mala, new Date())).toThrow(ExpresionInvalida)
    }
  })
})

describe('proximaEjecucion', () => {
  it('se calcula en UTC, no en la zona del servidor', () => {
    // Esta es la prueba que importa de todo el archivo. Si algún día alguien
    // quita el `tz` y lo deja al servidor, aquí se parte: la máquina de quien
    // desarrolla está en Ciudad de México y el contenedor, en UTC.
    expect(ZONA).toBe('UTC')
    const siguiente = proximaEjecucion('30 3 * * *', new Date('2027-03-10T00:00:00Z'))
    expect(siguiente.toISOString()).toBe('2027-03-10T03:30:00.000Z')
  })

  it('es estrictamente posterior, nunca igual', () => {
    // Si devolviera el mismo momento, una tarea recién ejecutada volvería a
    // estar vencida en el acto y el planificador la repetiría en bucle.
    const justoEnPunto = new Date('2027-01-01T04:00:00Z')
    const siguiente = proximaEjecucion('0 * * * *', justoEnPunto)
    expect(siguiente.getTime()).toBeGreaterThan(justoEnPunto.getTime())
    expect(siguiente.toISOString()).toBe('2027-01-01T05:00:00.000Z')
  })

  it('cruza el cambio de día', () => {
    const siguiente = proximaEjecucion('0 2 * * *', new Date('2027-01-01T23:50:00Z'))
    expect(siguiente.toISOString()).toBe('2027-01-02T02:00:00.000Z')
  })

  it('cruza el cambio de mes, con los días que tenga', () => {
    const siguiente = proximaEjecucion('0 0 1 * *', new Date('2027-02-15T10:00:00Z'))
    expect(siguiente.toISOString()).toBe('2027-03-01T00:00:00.000Z')
  })

  it('entiende el año bisiesto', () => {
    const siguiente = proximaEjecucion('0 0 29 2 *', new Date('2027-06-01T00:00:00Z'))
    expect(siguiente.toISOString()).toBe('2028-02-29T00:00:00.000Z')
  })

  it('con días de la semana, salta el fin de semana', () => {
    // 2027-01-08 es viernes; el siguiente laborable es el lunes 11.
    const siguiente = proximaEjecucion('0 9 * * 1-5', new Date('2027-01-08T10:00:00Z'))
    expect(siguiente.toISOString()).toBe('2027-01-11T09:00:00.000Z')
  })

  it('una expresión ilegible dice cuál era', () => {
    expect(() => proximaEjecucion('cada ratito', new Date())).toThrow(ExpresionInvalida)
    expect(() => proximaEjecucion('cada ratito', new Date())).toThrow(/«cada ratito»/)
  })
})

describe('proximasEjecuciones', () => {
  it('devuelve tantas como se le piden, en orden y sin repetir', () => {
    const momentos = proximasEjecuciones('0 * * * *', new Date('2027-01-01T00:30:00Z'), 4)
    expect(momentos.map((m) => m.toISOString())).toEqual([
      '2027-01-01T01:00:00.000Z',
      '2027-01-01T02:00:00.000Z',
      '2027-01-01T03:00:00.000Z',
      '2027-01-01T04:00:00.000Z',
    ])
  })

  it('cada una coincide con encadenar proximaEjecucion', () => {
    // Dos caminos al mismo sitio: si alguna vez dejan de coincidir, es que
    // una de las dos funciones se rompió.
    const desde = new Date('2027-05-20T08:17:00Z')
    const enLote = proximasEjecuciones('*/13 * * * *', desde, 5)

    let cursor = desde
    const encadenadas = enLote.map(() => {
      cursor = proximaEjecucion('*/13 * * * *', cursor)
      return cursor
    })

    expect(enLote).toEqual(encadenadas)
  })

  it('pedir cero devuelve nada, no falla', () => {
    expect(proximasEjecuciones('0 * * * *', new Date(), 0)).toEqual([])
  })

  it('el espaciado de */5 es de cinco minutos', () => {
    const momentos = proximasEjecuciones('*/5 * * * *', new Date('2027-01-01T00:00:00Z'), 3)
    const saltos = momentos.slice(1).map((m, i) => m.getTime() - momentos[i]!.getTime())
    expect(saltos.every((s) => s === 5 * 60_000)).toBe(true)
    expect(momentos[0]!.getTime() - new Date('2027-01-01T00:00:00Z').getTime()).toBe(5 * 60_000)
  })

  it('una hora de separación son sesenta minutos, también cruzando el día', () => {
    const momentos = proximasEjecuciones('0 * * * *', new Date('2027-12-31T22:10:00Z'), 3)
    expect(momentos.map((m) => m.toISOString())).toEqual([
      '2027-12-31T23:00:00.000Z',
      '2028-01-01T00:00:00.000Z',
      '2028-01-01T01:00:00.000Z',
    ])
    expect(momentos[2]!.getTime() - momentos[0]!.getTime()).toBe(2 * UNA_HORA)
  })
})
