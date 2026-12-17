/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  overrides: [
    {
      files: ['**/*.vue', '**/*.html'],
      customSyntax: 'postcss-html',
    },
  ],
  // La prohibición de valores crudos y de tokens primitivos la añade T-032.
  rules: {
    'custom-property-pattern': null,
    'selector-class-pattern': null,
  },
  ignoreFiles: ['**/node_modules/**', '.nuxt/**', '.output/**', 'coverage/**', '**/dist/**'],
}
