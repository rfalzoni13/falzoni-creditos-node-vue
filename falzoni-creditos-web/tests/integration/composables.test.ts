import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock $fetch
const mockFetch = vi.fn()
vi.stubGlobal('$fetch', mockFetch)

describe('Composables Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('useApi + useCurrency + useDate Integration', () => {
    it('deve buscar dados da API e formatá-los corretamente', async () => {
      // Mock da resposta da API
      const apiResponse = {
        numeroCredito: 'CR001',
        numeroNfse: 'NF123456',
        dataConstituicao: '2023-01-15T12:00:00.000Z',
        valorIssqn: 1500.75,
        tipoCredito: 'Tipo A',
        simplesNacional: true,
        aliquota: 5.5,
        valorFaturado: 30000.00,
        valorDeducao: 500.00,
        baseCalculo: 29500.00
      }

      mockFetch.mockResolvedValue(apiResponse)

      // Importar composables
      const { useApi } = await import('../../app/composables/useApi')
      const { useCurrency } = await import('../../app/composables/useCurrency')
      const { useDate } = await import('../../app/composables/useDate')
      const { usePercentage } = await import('../../app/composables/usePercentage')

      // Buscar dados
      const credito = await useApi('/api/creditos/CR001')

      // Verificar dados retornados
      expect(credito).toEqual(apiResponse)

      // Formatar dados usando os composables
      const valorFormatado = useCurrency(credito.valorIssqn)
      const dataFormatada = useDate(new Date(credito.dataConstituicao))
      const aliquotaFormatada = usePercentage(credito.aliquota)

      // Verificar formatações com tolerância para caracteres especiais
      expect(valorFormatado).toContain('1.500,75')
      expect(valorFormatado).toContain('R$')
      expect(dataFormatada).toBe('15/01/2023')
      expect(aliquotaFormatada).toBe('5.50%')
    })

    it('deve lidar com erro da API e usar valores padrão nos formatadores', async () => {
      mockFetch.mockRejectedValue(new Error('API Error'))

      const { useApi } = await import('../../app/composables/useApi')
      const { useCurrency } = await import('../../app/composables/useCurrency')
      const { usePercentage } = await import('../../app/composables/usePercentage')

      // Tentar buscar dados
      const result = await useApi('/api/creditos/INVALID')

      // Verificar que retornou undefined devido ao erro
      expect(result).toBeUndefined()

      // Usar formatadores com valores padrão/erro
      const currencyResult = useCurrency(0)
      expect(currencyResult).toContain('0,00')
      expect(currencyResult).toContain('R$')
      expect(usePercentage(null as any)).toBe('0%')
    })

    it('deve formatar múltiplos créditos de uma lista', async () => {
      const apiResponse = [
        {
          numeroCredito: 'CR001',
          dataConstituicao: '2023-01-15T12:00:00.000Z',
          valorIssqn: 1500.75,
          aliquota: 5.5
        },
        {
          numeroCredito: 'CR002',
          dataConstituicao: '2023-02-20T12:00:00.000Z',
          valorIssqn: 2500.50,
          aliquota: 7.5
        }
      ]

      mockFetch.mockResolvedValue(apiResponse)

      const { useApi } = await import('../../app/composables/useApi')
      const { useCurrency } = await import('../../app/composables/useCurrency')
      const { useDate } = await import('../../app/composables/useDate')
      const { usePercentage } = await import('../../app/composables/usePercentage')

      // Buscar lista de créditos
      const creditos = await useApi('/api/creditos')

      expect(creditos).toHaveLength(2)

      // Formatar dados de cada crédito
      const creditosFormatados = creditos.map((credito: any) => ({
        ...credito,
        valorIssqnFormatado: useCurrency(credito.valorIssqn),
        dataConstituicaoFormatada: useDate(new Date(credito.dataConstituicao)),
        aliquotaFormatada: usePercentage(credito.aliquota)
      }))

      // Verificar formatações
      expect(creditosFormatados[0].valorIssqnFormatado).toContain('1.500,75')
      expect(creditosFormatados[0].dataConstituicaoFormatada).toBe('15/01/2023')
      expect(creditosFormatados[0].aliquotaFormatada).toBe('5.50%')

      expect(creditosFormatados[1].valorIssqnFormatado).toContain('2.500,50')
      expect(creditosFormatados[1].dataConstituicaoFormatada).toBe('20/02/2023')
      expect(creditosFormatados[1].aliquotaFormatada).toBe('7.50%')
    })
  })

  describe('Workflow completo de busca', () => {
    it('deve simular fluxo completo: busca por NFSe → formatação → exibição', async () => {
      const nfseResponse = [
        {
          numeroCredito: 'CR001',
          numeroNfse: 'NF123456',
          dataConstituicao: '2023-01-15T12:00:00.000Z',
          valorIssqn: 1500.75,
          tipoCredito: 'Prestação de Serviços',
          simplesNacional: true,
          aliquota: 5.5,
          valorFaturado: 30000.00,
          valorDeducao: 500.00,
          baseCalculo: 29500.00
        }
      ]

      mockFetch.mockResolvedValue(nfseResponse)

      const { useApi } = await import('../../app/composables/useApi')
      const { useCurrency } = await import('../../app/composables/useCurrency')
      const { useDate } = await import('../../app/composables/useDate')
      const { usePercentage } = await import('../../app/composables/usePercentage')

      // Simular busca por NFSe
      const numeroNfse = 'NF123456'
      const creditos = await useApi(`/api/creditos/${numeroNfse}`)

      expect(creditos).toHaveLength(1)
      expect(mockFetch).toHaveBeenCalledWith('/api/creditos/NF123456')

      const credito = creditos[0]

      // Criar um objeto com dados formatados como seria feito na aplicação
      const creditoFormatado = {
        numeroCredito: credito.numeroCredito,
        numeroNfse: credito.numeroNfse,
        dataConstituicao: useDate(new Date(credito.dataConstituicao)),
        valorIssqn: useCurrency(credito.valorIssqn),
        tipoCredito: credito.tipoCredito,
        simplesNacional: credito.simplesNacional ? 'Sim' : 'Não',
        aliquota: usePercentage(credito.aliquota),
        valorFaturado: useCurrency(credito.valorFaturado),
        valorDeducao: useCurrency(credito.valorDeducao),
        baseCalculo: useCurrency(credito.baseCalculo)
      }

      // Verificar dados formatados com tolerância
      expect(creditoFormatado.numeroCredito).toBe('CR001')
      expect(creditoFormatado.numeroNfse).toBe('NF123456')
      expect(creditoFormatado.dataConstituicao).toBe('15/01/2023')
      expect(creditoFormatado.valorIssqn).toContain('1.500,75')
      expect(creditoFormatado.tipoCredito).toBe('Prestação de Serviços')
      expect(creditoFormatado.simplesNacional).toBe('Sim')
      expect(creditoFormatado.aliquota).toBe('5.50%')
      expect(creditoFormatado.valorFaturado).toContain('30.000,00')
      expect(creditoFormatado.valorDeducao).toContain('500,00')
      expect(creditoFormatado.baseCalculo).toContain('29.500,00')
    })

    it('deve simular fluxo de busca por crédito individual', async () => {
      const creditoResponse = {
        numeroCredito: 'CR001',
        numeroNfse: 'NF123456',
        dataConstituicao: '2023-01-15T12:00:00.000Z',
        valorIssqn: 1500.75,
        tipoCredito: 'Prestação de Serviços',
        simplesNacional: false,
        aliquota: 7.5,
        valorFaturado: 20000.00,
        valorDeducao: 200.00,
        baseCalculo: 19800.00
      }

      mockFetch.mockResolvedValue(creditoResponse)

      const { useApi } = await import('../../app/composables/useApi')
      const { useCurrency } = await import('../../app/composables/useCurrency')
      const { useDate } = await import('../../app/composables/useDate')
      const { usePercentage } = await import('../../app/composables/usePercentage')

      // Simular busca por número de crédito
      const numeroCredito = 'CR001'
      const credito = await useApi(`/api/creditos/credito/${numeroCredito}`)

      expect(mockFetch).toHaveBeenCalledWith('/api/creditos/credito/CR001')

      // Formatar dados para exibição
      const displayData = {
        ...credito,
        dataFormatada: useDate(new Date(credito.dataConstituicao)),
        valorIssqnFormatado: useCurrency(credito.valorIssqn),
        aliquotaFormatada: usePercentage(credito.aliquota),
        valorFaturadoFormatado: useCurrency(credito.valorFaturado),
        valorDeducaoFormatado: useCurrency(credito.valorDeducao),
        baseCalculoFormatado: useCurrency(credito.baseCalculo),
        simplesNacionalTexto: credito.simplesNacional ? 'Sim' : 'Não'
      }

      // Verificar formatações específicas
      expect(displayData.dataFormatada).toBe('15/01/2023')
      expect(displayData.valorIssqnFormatado).toContain('1.500,75')
      expect(displayData.aliquotaFormatada).toBe('7.50%')
      expect(displayData.valorFaturadoFormatado).toContain('20.000,00')
      expect(displayData.simplesNacionalTexto).toBe('Não')
    })
  })
})
