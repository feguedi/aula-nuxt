import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { applySchema, testPrisma } from '../fixtures/database'
import { smokeService, ForbiddenError } from '~~/server/services/smoke.service'
import { smokeRepository } from '~~/server/repositories/smoke.repository'

/**
 * TEMPORAL — T-012. Se borra al terminar la fase 2.
 *
 * Contra PostgreSQL de verdad: el objetivo del recorrido vertical es
 * comprobar que el stack encaja, y un simulacro no comprueba nada de eso.
 */
const prisma = testPrisma()

beforeAll(() => {
  applySchema()
})

afterAll(async () => {
  await prisma.smokeNote.deleteMany()
  await prisma.$disconnect()
})

describe('recorrido vertical sobre PostgreSQL', () => {
  it('lee lo que hay escrito en la base de datos', async () => {
    await smokeRepository.replaceAll(['Primera', 'Segunda'])

    const notas = await smokeService.listNotes('teacher')

    expect(notas.map((n) => n.title)).toEqual(['Primera', 'Segunda'])
  })

  it('niega la lectura al rol sin la capacidad', async () => {
    await expect(smokeService.listNotes('student')).rejects.toBeInstanceOf(ForbiddenError)
    await expect(smokeService.listNotes('guest')).rejects.toBeInstanceOf(ForbiddenError)
  })

  it('niega antes de tocar la base de datos', async () => {
    await smokeRepository.replaceAll(['No se debería ver'])

    const error = await smokeService.listNotes('guest').catch((e: unknown) => e)

    expect(error).toBeInstanceOf(ForbiddenError)
    expect((error as ForbiddenError).capability).toBe('smoke/note:view')
  })

  it('la transacción deja la tabla exactamente como se pidió', async () => {
    await smokeRepository.replaceAll(['A', 'B', 'C'])
    await smokeRepository.replaceAll(['D'])

    const filas = await prisma.smokeNote.findMany()
    expect(filas).toHaveLength(1)
    expect(filas[0]?.title).toBe('D')
  })
})
