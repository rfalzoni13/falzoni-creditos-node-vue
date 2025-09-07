import { describe, it, expect } from 'vitest'
import { useCurrency } from '../../../app/composables/useCurrency'

describe('useCurrency', () => {
  it('deve formatar moeda', () => {
    const result = useCurrency(1000)
    expect(result).toContain('1.000,00')
    expect(result).toContain('R$')
  })
})
