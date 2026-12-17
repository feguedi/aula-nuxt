import { usePrisma } from '../utils/prisma'

/** TEMPORAL — T-012. Se borra al terminar la fase 2. */
export interface SmokeNote {
  readonly id: number
  readonly title: string
}

export const smokeRepository = {
  async list(): Promise<SmokeNote[]> {
    const filas = await usePrisma().smokeNote.findMany({
      orderBy: { id: 'asc' },
      select: { id: true, title: true },
    })
    return filas
  },

  async replaceAll(titulos: readonly string[]): Promise<void> {
    const prisma = usePrisma()
    await prisma.$transaction([
      prisma.smokeNote.deleteMany(),
      prisma.smokeNote.createMany({ data: titulos.map((title) => ({ title })) }),
    ])
  },
}
