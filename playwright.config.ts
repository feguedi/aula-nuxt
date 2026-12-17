import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.APP_URL ?? 'http://localhost:3000'

export default defineConfig({
  testDir: './tests/e2e',
  // Un fallo intermitente se arregla o se borra el mismo día: no se reintenta.
  retries: 0,
  // Los recorridos comparten una base de datos real: en paralelo se pisan
  // los datos unos a otros. Se ejecutan en serie a propósito.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'es-MX',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: /.*\.a11y\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    { name: 'a11y', testMatch: /.*\.a11y\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'pnpm run dev',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
