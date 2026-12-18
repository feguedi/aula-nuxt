import { CronExpressionParser } from 'cron-parser'

/**
 * Expresiones de calendario para las tareas programadas (REQ-082).
 *
 * El cálculo del calendario lo hace `cron-parser`, no nosotros. La parte
 * difícil de una expresión cron no es leer los cinco campos: es que día del
 * mes y día de la semana se combinan con **o**, no con **y**, que los meses
 * tienen distinta longitud y que el horario de verano hace que algunas horas
 * ocurran dos veces y otras ninguna. Reimplementar eso sería reescribir un
 * problema resuelto y equivocarnos en los casos raros, que en una tarea
 * programada se traducen en «el recordatorio no salió» una vez al año.
 *
 * Lo que sí es nuestro está en `server/services/scheduler.service.ts`: qué
 * tarea toca, quién la ejecuta y cómo se impide que dos réplicas la cojan a
 * la vez. Eso es lo que ADR-0003 pide y lo que ninguna librería nos da.
 *
 * **Todo se calcula en UTC.** Ver `ZONA` más abajo y P-18.
 */

/**
 * La zona en la que se interpretan las expresiones.
 *
 * UTC, y de momento sin posibilidad de cambiarla. Una expresión `0 2 * * *`
 * entendida en UTC significa las 20:00 del día anterior en Ciudad de México,
 * que no es lo que quiere decir quien escribe «a las dos de la madrugada».
 *
 * No se ha supuesto cuál de las dos lecturas quiere la institución: está
 * anotada como **P-18** en `docs/00-contexto.md`. UTC es la que no depende de
 * dónde esté el servidor, así que es la que no sorprende mientras no haya
 * respuesta. El día que la haya, este es el único sitio que cambia:
 * `cron-parser` acepta la zona como opción.
 */
export const ZONA = 'UTC' as const

export class ExpresionInvalida extends Error {
  constructor(
    readonly expresion: string,
    causa: string,
  ) {
    super(`La expresión de calendario «${expresion}» no es válida: ${causa}`)
    this.name = 'ExpresionInvalida'
  }
}

/**
 * Exactamente cinco campos: minuto, hora, día del mes, mes, día de la semana.
 *
 * `cron-parser` es más permisivo que esto. Acepta `* * *` —rellenando los
 * campos que faltan— e incluso la cadena vacía, y acepta seis campos tomando
 * el primero como segundos. Las dos cosas nos hacen daño:
 *
 * - Un calendario mal escrito en el manifiesto de un módulo se aceptaría sin
 *   rechistar y la tarea correría a una cadencia que nadie pidió. Lo
 *   descubrió una prueba que esperaba que `* * *` fuera rechazado.
 * - Los segundos son una promesa que no podemos cumplir: el planificador da
 *   una pasada cada veinte segundos, así que una expresión de seis campos
 *   que pidiera «cada 30 segundos» no significaría lo que parece. Más vale
 *   rechazarla que cumplirla a medias.
 */
function tieneCincoCampos(expresion: string): boolean {
  return expresion.trim().split(/\s+/).filter(Boolean).length === 5
}

/** ¿Se puede interpretar? Para validar un manifiesto antes de instalarlo. */
export function esExpresionValida(expresion: string): boolean {
  if (!tieneCincoCampos(expresion)) return false
  try {
    CronExpressionParser.parse(expresion, { tz: ZONA })
    return true
  } catch {
    return false
  }
}

/**
 * La siguiente vez que toca, estrictamente **después** de `desde`.
 *
 * «Estrictamente después» importa: si devolviera un momento igual a `desde`,
 * una tarea que acaba de ejecutarse volvería a estar vencida en el acto y el
 * planificador la repetiría en bucle.
 */
export function proximaEjecucion(expresion: string, desde: Date): Date {
  if (!tieneCincoCampos(expresion)) {
    throw new ExpresionInvalida(expresion, 'debe tener exactamente cinco campos')
  }
  try {
    return CronExpressionParser.parse(expresion, {
      currentDate: desde,
      tz: ZONA,
    })
      .next()
      .toDate()
  } catch (error) {
    throw new ExpresionInvalida(expresion, error instanceof Error ? error.message : String(error))
  }
}

/**
 * Las siguientes `cuantas` ejecuciones. Para que administración pueda
 * enseñar «y después» sin que nadie tenga que descifrar los cinco campos.
 */
export function proximasEjecuciones(expresion: string, desde: Date, cuantas: number): Date[] {
  if (!tieneCincoCampos(expresion)) {
    throw new ExpresionInvalida(expresion, 'debe tener exactamente cinco campos')
  }

  const iterador = (() => {
    try {
      return CronExpressionParser.parse(expresion, { currentDate: desde, tz: ZONA })
    } catch (error) {
      throw new ExpresionInvalida(expresion, error instanceof Error ? error.message : String(error))
    }
  })()

  const momentos: Date[] = []
  for (let i = 0; i < cuantas; i++) momentos.push(iterador.next().toDate())
  return momentos
}
