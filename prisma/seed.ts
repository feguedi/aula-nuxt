/**
 * Sembrado determinista.
 *
 * Crea el sitio pequeño pero completo que describe docs/04-testing/estrategia.md:
 * dos categorías, tres cursos, un docente, veinte estudiantes, grupos, una
 * actividad de cada tipo del MVP y calificaciones.
 *
 * Se llena conforme las entidades existan. Hoy no hay ninguna.
 */
async function main(): Promise<void> {
  console.info('Sembrado: todavía no hay entidades que sembrar (llegan en la fase 2).')
}

main().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})

export {}
