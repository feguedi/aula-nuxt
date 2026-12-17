// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt()
  .override('nuxt/typescript/rules', {
    rules: {
      // Regla 8 de AGENTS.md: nada de `any` ni `@ts-ignore`.
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-ignore': true,
          'ts-nocheck': true,
          'ts-expect-error': 'allow-with-description',
        },
      ],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  })
  // Las reglas de capas (@carbon fuera de la app, imports entre módulos)
  // las añade T-032.
  .append({
    name: 'aula/ignores',
    ignores: ['docs/**', '.nuxt/**', '.output/**', 'coverage/**', 'dist/**', '**/dist/**'],
  })
