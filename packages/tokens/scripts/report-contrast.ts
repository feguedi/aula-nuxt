/**
 * Genera las tablas de `docs/02-architecture/contraste-paleta.md`.
 *
 *   pnpm run tokens:contraste            → escribe las tablas por salida estándar
 *   pnpm run tokens:contraste -- --check → no escribe nada; sale con código 1 si
 *                                          algún par declarado no cumple
 *
 * Las tablas del documento son la salida de este script, pegada. Cuando la
 * paleta cambie, se vuelve a ejecutar; no se editan las tablas a mano.
 */

import { UMBRALES, type Uso, razonDeContraste, razonPublicada } from '../src/color/contrast.js'
import {
  GRADOS,
  type Hex,
  type NombreRampa,
  type Primitivo,
  rampas,
  valor,
} from '../src/color/palette.js'
import {
  type NombreToken,
  type Tema,
  paresDeclarados,
  primitivoDe,
  tokensSemanticos,
} from '../src/color/tokens-semanticos.js'

const TEMAS: readonly Tema[] = ['claro', 'oscuro']

/** Las tres capas de fondo de cada tema, en orden de arriba hacia abajo. */
const CAPAS = ['fondo', 'superficie', 'campo'] as const satisfies readonly NombreToken[]

const ETIQUETA_USO: Readonly<Record<Uso, string>> = {
  textoNormal: 'texto normal',
  textoGrande: 'texto grande',
  noTextual: 'control, borde o icono',
}

function fila(celdas: readonly string[]): string {
  return `| ${celdas.join(' | ')} |`
}

function cabecera(celdas: readonly string[]): string {
  return [fila(celdas), fila(celdas.map(() => '---'))].join('\n')
}

function veredicto(razon: number, uso: Uso): string {
  return razon >= UMBRALES[uso] ? 'sí' : 'no'
}

/** `4.87` con dos decimales y una marca de si llega a cada umbral. */
function celdaRazon(primerPlano: Hex, fondo: Hex): string {
  const razon = razonDeContraste(primerPlano, fondo)
  const publicada = razonPublicada(primerPlano, fondo).toFixed(2)
  if (razon >= UMBRALES.textoNormal) return `**${publicada}** · texto`
  if (razon >= UMBRALES.noTextual) return `${publicada} · grande/control`
  return `${publicada} · —`
}

/** Matriz de una rampa contra las tres capas de un tema. */
function matrizDeRampa(nombre: NombreRampa, tema: Tema): string {
  const capas = CAPAS.map((capa) => valor(primitivoDe(capa, tema)))
  const lineas = [
    cabecera(['variante', 'hex', ...CAPAS.map((c) => `sobre \`${c}\``)]),
    ...GRADOS.map((grado) => {
      const hex = rampas[nombre][grado]
      return fila([
        `\`${nombre}-${grado}\``,
        `\`${hex}\``,
        ...capas.map((capa) => celdaRazon(hex, capa)),
      ])
    }),
  ]
  return lineas.join('\n')
}

/**
 * La variante que menos se aleja del color pleno y todavía llega al umbral.
 *
 * Sobre una capa clara eso significa la más clara que aún contrasta, así que
 * se recorre la rampa de 50 a 950; sobre una capa oscura, la más oscura, y se
 * recorre al revés. Es la respuesta a «no llega, ¿y cuál sí?».
 */
function primeraQueLlega(nombre: NombreRampa, capa: Hex, uso: Uso, tema: Tema): Primitivo | null {
  const orden = tema === 'claro' ? GRADOS : [...GRADOS].reverse()
  for (const grado of orden) {
    if (razonDeContraste(rampas[nombre][grado], capa) >= UMBRALES[uso]) {
      return `${nombre}-${grado}`
    }
  }
  return null
}

function tablaDeUmbralMinimo(tema: Tema): string {
  const nombres = Object.keys(rampas) as NombreRampa[]
  const lineas = [
    cabecera(['rampa', 'capa', 'mínima para texto (4.5:1)', 'mínima para control (3:1)']),
  ]
  for (const nombre of nombres) {
    for (const capa of CAPAS) {
      const hex = valor(primitivoDe(capa, tema))
      const texto = primeraQueLlega(nombre, hex, 'textoNormal', tema)
      const control = primeraQueLlega(nombre, hex, 'noTextual', tema)
      lineas.push(
        fila([
          `\`${nombre}\``,
          `\`${capa}\``,
          texto === null
            ? '— ninguna'
            : `\`${texto}\` (${razonPublicada(valor(texto), hex).toFixed(2)})`,
          control === null
            ? '— ninguna'
            : `\`${control}\` (${razonPublicada(valor(control), hex).toFixed(2)})`,
        ]),
      )
    }
  }
  return lineas.join('\n')
}

function tablaDeTokens(): string {
  const nombres = Object.keys(tokensSemanticos) as NombreToken[]
  const lineas = [cabecera(['token', 'tema claro', 'tema oscuro', 'para qué'])]
  for (const nombre of nombres) {
    const token = tokensSemanticos[nombre]
    lineas.push(
      fila([
        `\`${nombre}\``,
        `\`${token.claro}\` \`${valor(token.claro)}\``,
        `\`${token.oscuro}\` \`${valor(token.oscuro)}\``,
        token.descripcion,
      ]),
    )
  }
  return lineas.join('\n')
}

interface ResultadoDePar {
  readonly linea: string
  readonly cumple: boolean
}

function tablaDeParesDeclarados(tema: Tema): { tabla: string; fallos: number } {
  const lineas = [cabecera(['primer plano', 'sobre', 'uso', 'razón', 'umbral', '¿cumple?'])]
  let fallos = 0
  for (const par of paresDeclarados) {
    if (par.soloTema !== undefined && par.soloTema !== tema) continue
    const primerPlano = valor(primitivoDe(par.primerPlano, tema))
    const fondo = valor(primitivoDe(par.fondo, tema))
    const razon = razonDeContraste(primerPlano, fondo)
    const resultado: ResultadoDePar = {
      linea: fila([
        `\`${par.primerPlano}\``,
        `\`${par.fondo}\``,
        ETIQUETA_USO[par.uso],
        razonPublicada(primerPlano, fondo).toFixed(2),
        `${UMBRALES[par.uso]}:1`,
        veredicto(razon, par.uso),
      ]),
      cumple: razon >= UMBRALES[par.uso],
    }
    if (!resultado.cumple) fallos += 1
    lineas.push(resultado.linea)
  }
  return { tabla: lineas.join('\n'), fallos }
}

function generar(): { texto: string; fallos: number } {
  const bloques: string[] = []
  let fallos = 0

  bloques.push(
    '<!-- Generado por packages/tokens/scripts/report-contrast.ts. No editar a mano. -->',
  )

  for (const tema of TEMAS) {
    bloques.push(`### Tema ${tema}`)
    bloques.push(
      `Capas: ${CAPAS.map((c) => `\`${c}\` = \`${valor(primitivoDe(c, tema))}\``).join(', ')}.`,
    )

    const nombres = Object.keys(rampas) as NombreRampa[]
    for (const nombre of nombres) {
      bloques.push(`#### \`${nombre}\` — tema ${tema}`)
      bloques.push(matrizDeRampa(nombre, tema))
    }

    bloques.push(`#### Variante más próxima al color pleno que todavía llega — tema ${tema}`)
    bloques.push(tablaDeUmbralMinimo(tema))

    bloques.push(`#### Pares declarados — tema ${tema}`)
    const { tabla, fallos: f } = tablaDeParesDeclarados(tema)
    bloques.push(tabla)
    fallos += f
  }

  bloques.push('### Tokens semánticos')
  bloques.push(tablaDeTokens())

  return { texto: bloques.join('\n\n'), fallos }
}

const soloComprobar = process.argv.includes('--check')
const { texto, fallos } = generar()

if (soloComprobar) {
  if (fallos > 0) {
    process.stderr.write(`${fallos} par(es) declarado(s) no llegan a su umbral.\n`)
    process.exit(1)
  }
  process.stdout.write('Todos los pares declarados cumplen su umbral.\n')
} else {
  process.stdout.write(`${texto}\n`)
  if (fallos > 0) {
    process.stderr.write(`\nAviso: ${fallos} par(es) declarado(s) no llegan a su umbral.\n`)
    process.exitCode = 1
  }
}
