import { expect, test } from '@playwright/test'
import { PrismaClient } from '@prisma/client'

/**
 * TEMPORAL — recorrido vertical de la fase 1 (T-012).
 * Se borra al terminar la fase 2.
 *
 * Comprueba de punta a punta lo único que esta fase tiene que demostrar:
 * el navegador pide una pantalla, Nitro llama a un servicio, el servicio
 * decide el permiso y lee de PostgreSQL, y lo leído aparece en pantalla.
 */
const prisma = new PrismaClient()

/** Espera a que Vue haya tomado el control antes de tocar nada. */
async function abrirYaHidratada(page: import('@playwright/test').Page): Promise<void> {
  await page.goto('/smoke')
  await expect(page.locator('main[data-hydrated="true"]')).toBeVisible()
}

test.beforeAll(async () => {
  await prisma.smokeNote.deleteMany()
  await prisma.smokeNote.createMany({
    data: [{ title: 'Nota de ejemplo uno' }, { title: 'Nota de ejemplo dos' }],
  })
})

test.afterAll(async () => {
  await prisma.smokeNote.deleteMany()
  await prisma.$disconnect()
})

test('el rol con la capacidad ve lo que hay en la base de datos', async ({ page }) => {
  await abrirYaHidratada(page)

  const notas = page.getByTestId('notes')
  await expect(notas).toBeVisible()
  await expect(notas.getByRole('listitem')).toHaveText([
    'Nota de ejemplo uno',
    'Nota de ejemplo dos',
  ])
})

test('el rol sin la capacidad no ve nada y se le dice por qué', async ({ page }) => {
  await abrirYaHidratada(page)
  await page.getByTestId('role').selectOption('student')

  await expect(page.getByTestId('forbidden')).toBeVisible()
  await expect(page.getByTestId('notes')).toHaveCount(0)
})

test('la API deniega por sí sola, sin pasar por la pantalla', async ({ request }) => {
  const permitida = await request.get('/api/smoke/notes?role=teacher')
  expect(permitida.status()).toBe(200)

  const denegada = await request.get('/api/smoke/notes?role=student')
  expect(denegada.status()).toBe(403)
})
