import { describe, it, expect } from 'vitest'
import { useDate } from '../../../app/composables/useDate'

describe('useDate', () => {
  it('deve formatar datas corretamente', () => {
    const date = new Date('2023-12-25T12:00:00.000Z')
    const result = useDate(date)
    expect(result).toMatch(/\d{2}\/\d{2}\/2023/)
  })

  it('deve formatar datas com diferentes meses', () => {
    const date1 = new Date('2023-01-15T12:00:00.000Z')
    const date2 = new Date('2023-06-30T12:00:00.000Z')
    const date3 = new Date('2023-12-01T12:00:00.000Z')
    
    expect(useDate(date1)).toMatch(/\d{2}\/01\/2023/)
    expect(useDate(date2)).toMatch(/\d{2}\/06\/2023/)
    expect(useDate(date3)).toMatch(/\d{2}\/12\/2023/)
  })

  it('deve formatar datas de anos diferentes', () => {
    const date1 = new Date('2020-03-15T12:00:00.000Z')
    const date2 = new Date('2025-08-22T12:00:00.000Z')
    
    expect(useDate(date1)).toMatch(/\d{2}\/03\/2020/)
    expect(useDate(date2)).toMatch(/\d{2}\/08\/2025/)
  })

  it('deve formatar datas com dias e meses de um dígito', () => {
    const date = new Date('2023-01-05T12:00:00.000Z')
    const result = useDate(date)
    expect(result).toMatch(/\d{2}\/01\/2023/)
  })

  it('deve lidar com datas inválidas', () => {
    const invalidDate = new Date('invalid-date')
    const result = useDate(invalidDate)
    expect(result).toBe('Invalid date')
  })

  it('deve retornar string no formato DD/MM/YYYY', () => {
    const date = new Date('2023-06-15T12:00:00.000Z')
    const result = useDate(date)
    expect(result).toMatch(/^\d{2}\/\d{2}\/\d{4}$/)
  })

  it('deve funcionar com diferentes tipos de input de data', () => {
    const date1 = new Date(2023, 0, 1) // Janeiro é 0
    const date2 = new Date(2023, 11, 31) // Dezembro é 11
    
    expect(useDate(date1)).toMatch(/01\/01\/2023/)
    expect(useDate(date2)).toMatch(/31\/12\/2023/)
  })
})
