import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/**
 * Suelo de accesibilidad desde el primer día (REQ-900). La auditoría
 * completa de las pantallas del MVP es T-093; esto solo garantiza que
 * el andamiaje de axe existe y corre en CI.
 */
test('la portada no tiene violaciones críticas ni graves', async ({ page }) => {
  await page.goto('/')

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()

  const serias = violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')

  expect(serias.map((v) => `${v.id}: ${v.help}`)).toEqual([])
})
