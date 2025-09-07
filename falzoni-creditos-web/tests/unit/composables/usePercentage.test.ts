import { describe, it, expect } from 'vitest'
import { usePercentage } from '../../../app/composables/usePercentage'

describe('usePercentage', () => {
  it('deve formatar percentuais positivos corretamente', () => {
    expect(usePercentage(25)).toBe('25.00%')
    expect(usePercentage(100)).toBe('100.00%')
    expect(usePercentage(0.5)).toBe('0.50%')
  })

  it('deve formatar zero corretamente', () => {
    expect(usePercentage(0)).toBe('0.00%')
  })

  it('deve formatar percentuais negativos corretamente', () => {
    expect(usePercentage(-10)).toBe('-10.00%')
    expect(usePercentage(-0.25)).toBe('-0.25%')
  })

  it('deve formatar percentuais com várias casas decimais', () => {
    expect(usePercentage(33.333333)).toBe('33.33%')
    expect(usePercentage(66.666666)).toBe('66.67%')
    expect(usePercentage(1.234567)).toBe('1.23%')
  })

  it('deve lidar com valores null', () => {
    expect(usePercentage(null as any)).toBe('0%')
  })

  it('deve lidar com valores undefined', () => {
    expect(usePercentage(undefined as any)).toBe('0%')
  })

  it('deve lidar com valores NaN', () => {
    expect(usePercentage(NaN)).toBe('0%')
  })

  it('deve lidar com strings que podem ser convertidas para número', () => {
    expect(usePercentage('10' as any)).toBe('10.00%')
    expect(usePercentage('25.5' as any)).toBe('25.50%')
  })

  it('deve lidar com strings que não podem ser convertidas para número', () => {
    expect(usePercentage('abc' as any)).toBe('0%')
    expect(usePercentage('10abc' as any)).toBe('0%')
  })

  it('deve formatar percentuais muito pequenos', () => {
    expect(usePercentage(0.01)).toBe('0.01%')
    expect(usePercentage(0.001)).toBe('0.00%')
  })

  it('deve formatar percentuais muito grandes', () => {
    expect(usePercentage(1000)).toBe('1000.00%')
    expect(usePercentage(9999.99)).toBe('9999.99%')
  })
})
