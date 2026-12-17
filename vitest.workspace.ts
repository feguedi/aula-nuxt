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
      // Comparten base de datos: en serie para que no se pisen.
      fileParallelism: false,
    },
  },
]
