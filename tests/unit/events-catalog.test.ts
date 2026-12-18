import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import {
  EventoMalDefinido,
  FORMA_DEL_NOMBRE,
  definirEvento,
  prefijoDelComponente,
} from '@aula/core'

/**
 * El catálogo de eventos (REQ-080).
 *
 * Todo lo que se prueba aquí falla **al cargar el módulo**, no al emitir. Esa
 * es la mitad del valor: un evento mal declarado no llega a producción
 * esperando a que alguien lo emita por primera vez.
 */

const datosVacios = z.object({})

describe('prefijoDelComponente', () => {
  it.each([
    ['core', 'core.'],
    ['mod_assign', 'mod.assign.'],
    ['enrol_self', 'enrol.self.'],
    ['local_mondragon_sync', 'local.mondragon.sync.'],
  ])('%s → %s', (componente, esperado) => {
    expect(prefijoDelComponente(componente)).toBe(esperado)
  })
})

describe('la forma del nombre', () => {
  it.each([
    'core.course.created',
    'mod.assign.submitted',
    'core.role.assignment.created',
    'mod.quiz.attempt.abandoned',
  ])('admite «%s»', (nombre) => {
    expect(FORMA_DEL_NOMBRE.test(nombre)).toBe(true)
  })

  it.each([
    ['core.course', 'solo dos segmentos: no se puede filtrar por objeto'],
    ['Core.Course.Created', 'mayúsculas'],
    ['core..created', 'un segmento vacío'],
    ['core.course.created.', 'termina en punto'],
    ['.core.course.created', 'empieza por punto'],
    ['core.course-module.created', 'un guion'],
    ['core.curso.creado', 'español en un identificador: es válido de forma, lo veta la convención'],
    ['2core.course.created', 'empieza por dígito'],
    ['core course created', 'espacios'],
  ])('rechaza «%s» (%s)', (nombre, _porque) => {
    // El penúltimo caso pasa la forma: se incluye para dejar claro que la
    // expresión regular comprueba la forma, no el idioma. La regla de que los
    // identificadores van en inglés la impone AGENTS.md y la revisión, no
    // esta expresión, y conviene no fingir que sí.
    const esElCasoDelIdioma = nombre === 'core.curso.creado'
    expect(FORMA_DEL_NOMBRE.test(nombre)).toBe(esElCasoDelIdioma)
  })
})

describe('definirEvento', () => {
  it('devuelve la definición intacta cuando está bien', () => {
    const definicion = definirEvento({
      nombre: 'mod.assign.submitted',
      componente: 'mod_assign',
      descripcion: 'Alguien entregó una tarea.',
      datos: datosVacios,
    })
    expect(definicion.nombre).toBe('mod.assign.submitted')
    expect(definicion.componente).toBe('mod_assign')
  })

  it('rechaza un nombre con mala forma', () => {
    expect(() =>
      definirEvento({
        nombre: 'malo',
        componente: 'core',
        descripcion: 'x',
        datos: datosVacios,
      }),
    ).toThrow(EventoMalDefinido)
  })

  it('exige que el nombre empiece por el prefijo de su componente', () => {
    // El caso que esto impide: un módulo emitiendo eventos que parecen del
    // núcleo. Quien lea el registro creería que fue el sistema.
    expect(() =>
      definirEvento({
        nombre: 'core.course.created',
        componente: 'mod_assign',
        descripcion: 'Un módulo fingiendo ser el núcleo.',
        datos: datosVacios,
      }),
    ).toThrow(/debe empezar por «mod\.assign\.»/)
  })

  it('tampoco deja a un módulo invadir el espacio de otro', () => {
    expect(() =>
      definirEvento({
        nombre: 'mod.quiz.attempt.started',
        componente: 'mod_assign',
        descripcion: 'Invadiendo el espacio del vecino.',
        datos: datosVacios,
      }),
    ).toThrow(EventoMalDefinido)
  })

  it('exige descripción, porque el visor la muestra', () => {
    expect(() =>
      definirEvento({
        nombre: 'core.course.created',
        componente: 'core',
        descripcion: '   ',
        datos: datosVacios,
      }),
    ).toThrow(/no tiene descripción/)
  })

  it('el esquema de datos acompaña a la definición y valida de verdad', () => {
    const definicion = definirEvento({
      nombre: 'mod.assign.graded',
      componente: 'mod_assign',
      descripcion: 'Se calificó una entrega.',
      datos: z.object({ nota: z.number().min(0).max(10) }),
    })

    expect(definicion.datos.safeParse({ nota: 7.5 }).success).toBe(true)
    expect(definicion.datos.safeParse({ nota: 11 }).success).toBe(false)
    expect(definicion.datos.safeParse({}).success).toBe(false)
  })
})
