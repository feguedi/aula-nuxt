import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.APP_URL ?? 'http://localhost:3000'

export default defineConfig({
  testDir: './tests/e2e',
  // Un fallo intermitente se arregla o se borra el mismo día: no se reintenta.
  retries: 0,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'es-MX',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'a11y', testMatch: /.*\.a11y\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'pnpm run dev',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
