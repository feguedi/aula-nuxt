/**
 * Paleta institucional de la universidad, tal y como la fijó la dirección
 * del proyecto en `docs/plan/TASKS.md`, más la rampa neutra que esa paleta
 * no cubre.
 *
 * Estos valores NO se retocan. Si un par no llega al contraste exigido por
 * REQ-900, la respuesta es elegir otra variante de la misma rampa, nunca
 * cambiar el hexadecimal. Ver `docs/02-architecture/contraste-paleta.md`.
 */

/** Los once peldaños que tiene cada rampa. */
export const GRADOS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

export type Grado = (typeof GRADOS)[number]

/** Un color hexadecimal de seis dígitos, en minúsculas y con almohadilla. */
export type Hex = `#${string}`

export type Rampa = Readonly<Record<Grado, Hex>>

/** Naranja institucional del tema claro. Anclaje de marca: el grado 500. */
export const naranjaClaro: Rampa = {
  50: '#fff1e5',
  100: '#ffe2cc',
  200: '#ffc599',
  300: '#ffa866',
  400: '#ff8b33',
  500: '#ff6e00',
  600: '#cc5800',
  700: '#994200',
  800: '#662c00',
  900: '#331600',
  950: '#240f00',
}

/** Naranja institucional del tema oscuro. Anclaje de marca: el grado 500. */
export const naranjaOscuro: Rampa = {
  50: '#fef4ee',
  100: '#fce7d8',
  200: '#f8cbb0',
  300: '#f4a77d',
  400: '#ee7a49',
  500: '#e9511d',
  600: '#db3f1b',
  700: '#b62e18',
  800: '#91261b',
  900: '#752219',
  950: '#3f0e0b',
}

/** Azul institucional del tema claro. Anclaje de marca: el grado 600. */
export const azulClaro: Rampa = {
  50: '#f0f8ff',
  100: '#e0effe',
  200: '#b9e1fe',
  300: '#7cc9fd',
  400: '#36adfa',
  500: '#0c93eb',
  600: '#006ebf',
  700: '#015ca3',
  800: '#064f86',
  900: '#0b426f',
  950: '#072a4a',
}

/** Azul institucional del tema oscuro. Anclaje de marca: el grado 800. */
export const azulOscuro: Rampa = {
  50: '#eff7ff',
  100: '#deeeff',
  200: '#b6deff',
  300: '#76c5ff',
  400: '#2da9ff',
  500: '#0291f5',
  600: '#0075d2',
  700: '#005caa',
  800: '#004a87',
  900: '#074073',
  950: '#04284d',
}

/**
 * Rampa neutra. La paleta institucional trae un solo gris, `#F6F6F6`, que
 * sirve como superficie clara y para nada más: no hay con qué pintar texto,
 * bordes ni fondos oscuros. Esta rampa la extiende manteniendo ese valor
 * intacto en el grado 100 y añadiendo peldaños sin tinte (R = G = B), para
 * que el gris no arrastre al naranja ni al azul hacia ningún lado.
 *
 * Es una suposición explícita, no una decisión de la dirección: está
 * registrada como P-14 en `docs/00-contexto.md`.
 */
export const gris: Rampa = {
  50: '#fbfbfb',
  100: '#f6f6f6',
  200: '#e8e8e8',
  300: '#d4d4d4',
  400: '#a8a8a8',
  500: '#8d8d8d',
  600: '#6f6f6f',
  700: '#525252',
  800: '#3d3d3d',
  900: '#262626',
  950: '#161616',
}

/** Los dos extremos, fuera de rampa. */
export const blanco: Hex = '#ffffff'
export const negro: Hex = '#000000'

export const rampas = {
  'naranja-claro': naranjaClaro,
  'naranja-oscuro': naranjaOscuro,
  'azul-claro': azulClaro,
  'azul-oscuro': azulOscuro,
  gris,
} as const

export type NombreRampa = keyof typeof rampas

/** Nombre legible de un primitivo, p. ej. `azul-claro-600`. */
export type Primitivo = `${NombreRampa}-${Grado}` | 'blanco' | 'negro'

/** Resuelve el hexadecimal de un primitivo. */
export function valor(primitivo: Primitivo): Hex {
  if (primitivo === 'blanco') return blanco
  if (primitivo === 'negro') return negro
  const corte = primitivo.lastIndexOf('-')
  const nombre = primitivo.slice(0, corte) as NombreRampa
  const grado = Number(primitivo.slice(corte + 1)) as Grado
  const rampa = rampas[nombre]
  if (rampa === undefined) throw new Error(`Rampa desconocida: ${primitivo}`)
  const hex = rampa[grado]
  if (hex === undefined) throw new Error(`Grado desconocido: ${primitivo}`)
  return hex
}

/** Todos los primitivos, en orden de rampa y grado. */
export function todosLosPrimitivos(): readonly Primitivo[] {
  const nombres = Object.keys(rampas) as NombreRampa[]
  const lista: Primitivo[] = ['blanco']
  for (const nombre of nombres) {
    for (const grado of GRADOS) lista.push(`${nombre}-${grado}`)
  }
  lista.push('negro')
  return lista
}
