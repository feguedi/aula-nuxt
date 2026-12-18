/**
 * Dos conjuntos de pruebas con necesidades distintas:
 * `unit` no toca nada externo y corre en cualquier sitio; `api` necesita
 * PostgreSQL de verdad. CI los ejecuta como trabajos separados.
 */
export default [
  {
    extends: './vitest.config.ts',
    test: {
      name: 'unit',
      include: ['tests/unit/**/*.test.ts', 'core/**/*.test.ts', 'packages/*/src/**/*.test.ts'],
    },
  },
  {
    extends: './vitest.config.ts',
    test: {
      name: 'api',
      include: ['tests/api/**/*.test.ts', 'server/**/*.test.ts'],
      // Comparten base de datos, así que tienen que ir en serie de verdad.
      //
      // `fileParallelism: false` por sí solo no bastó: con dos archivos que
      // vacían las mismas tablas en su `beforeEach`, uno borraba los datos
      // del otro a media prueba y los fallos salían en el archivo
      // equivocado. Se fija además un único trabajador.
      fileParallelism: false,
      maxWorkers: 1,
      minWorkers: 1,
      poolOptions: { forks: { singleFork: true }, threads: { singleThread: true } },
    },
  },
]
