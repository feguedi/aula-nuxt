/**
 * Genera el esqueleto de un módulo: `pnpm gen:module mod-nombre`.
 * Lo construye T-017, cuando exista el contrato de módulo.
 */
const nombre = process.argv[2]

if (!nombre) {
  console.error('Uso: pnpm gen:module <tipo>-<nombre>')
  process.exit(1)
}

console.error(`Generador pendiente (T-017). Pedido: ${nombre}`)
process.exit(1)

export {}
