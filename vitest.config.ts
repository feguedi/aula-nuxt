import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@aula/core': fileURLToPath(new URL('./core/src', import.meta.url)),
      '@aula/ui': fileURLToPath(new URL('./packages/ui/src', import.meta.url)),
      '@aula/tokens': fileURLToPath(new URL('./packages/tokens/src', import.meta.url)),
      '~~': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'node',
    include: [
      'tests/unit/**/*.test.ts',
      'tests/api/**/*.test.ts',
      'core/**/*.test.ts',
      'server/**/*.test.ts',
    ],
    exclude: ['**/node_modules/**', 'tests/e2e/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      // Suelos de docs/04-testing/estrategia.md.
      // Se elevan por ámbito según crece cada capa.
      include: ['core/**/*.ts', 'server/**/*.ts', 'packages/*/src/**/*.ts'],
      exclude: ['**/*.test.ts', '**/types.ts', '**/*.d.ts'],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 60,
        statements: 70,
      },
    },
  },
})
