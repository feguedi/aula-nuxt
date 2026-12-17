import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  future: { compatibilityVersion: 4 },

  modules: ['@nuxt/eslint'],

  app: {
    head: {
      // Sin `lang` un lector de pantalla pronuncia el español con fonética
      // inglesa. WCAG 2.1 AA, criterio 3.1.1 (REQ-900).
      htmlAttrs: { lang: 'es' },
    },
  },

  // Capa 1 y 2 del sistema de diseño. La app nunca importa de Carbon.
  alias: {
    '@aula/core': fileURLToPath(new URL('./core/src', import.meta.url)),
    '@aula/ui': fileURLToPath(new URL('./packages/ui/src', import.meta.url)),
    '@aula/tokens': fileURLToPath(new URL('./packages/tokens/src', import.meta.url)),
  },

  typescript: {
    strict: true,
    typeCheck: false, // lo hace `pnpm typecheck`; en dev estorba
    // ADR-0007. Nuxt ya pone `strict` y `noUncheckedIndexedAccess`;
    // el resto se añade aquí para que llegue a los tsconfig generados.
    tsConfig: {
      compilerOptions: {
        exactOptionalPropertyTypes: true,
        noFallthroughCasesInSwitch: true,
        noImplicitReturns: true,
      },
    },
  },

  nitro: {
    // Las variables de entorno se validan al arrancar, no al usarse.
    // Ver server/plugins/00.env.ts
    experimental: { asyncContext: true },
  },

  runtimeConfig: {
    databaseUrl: '',
    redisUrl: '',
    sessionSecret: '',
    googleClientId: '',
    googleClientSecret: '',
    authAllowedDomains: '',
    bootstrapAdminEmail: '',
    srhBaseUrl: '',
    srhToken: '',
    smtpUrl: '',
    mailFrom: '',
    public: {
      appUrl: '',
    },
  },

  devtools: { enabled: true },
})
