import { describe, expect, it } from 'vitest'
import { brand, type Brand } from './brand'

type CourseId = Brand<number, 'CourseId'>

describe('brand', () => {
  it('conserva el valor que envuelve', () => {
    const id: CourseId = brand<number, 'CourseId'>(42)
    expect(id).toBe(42)
  })

  it('sigue sirviendo como el tipo base en tiempo de ejecución', () => {
    const id: CourseId = brand<number, 'CourseId'>(7)
    expect(id + 1).toBe(8)
  })
})
