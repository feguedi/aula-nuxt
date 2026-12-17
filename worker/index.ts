/**
 * Punto de entrada en modo worker.
 *
 * Proceso independiente del web (ADR-0003). Aquí viven el planificador de
 * tareas, las colas, el correo saliente, la indexación y el antivirus.
 * Ninguna de esas cosas corre dentro de una petición HTTP.
 *
 * Lo construye T-015.
 */
function main(): void {
  console.info('Worker arriba. Sin tareas registradas todavía (llegan con T-015).')
}

main()

export {}
