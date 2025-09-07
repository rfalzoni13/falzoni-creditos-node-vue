import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock do $fetch global do Nuxt
const mockFetch = vi.fn()
vi.stubGlobal('$fetch', mockFetch)

const { useApi } = await import('../../../app/composables/useApi')

describe('useApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    console.error = vi.fn() // Mock console.error para não poluir os testes
  })

  it('deve fazer uma requisição e retornar dados com sucesso', async () => {
    const mockData = { id: 1, name: 'Test' }
    mockFetch.mockResolvedValue(mockData)

    const result = await useApi('/test-endpoint')

    expect(mockFetch).toHaveBeenCalledWith('/test-endpoint')
    expect(result).toEqual(mockData)
  })

  it('deve fazer requisição para URLs diferentes', async () => {
    const mockData1 = { id: 1 }
    const mockData2 = { id: 2 }
    
    mockFetch
      .mockResolvedValueOnce(mockData1)
      .mockResolvedValueOnce(mockData2)

    const result1 = await useApi('/endpoint1')
    const result2 = await useApi('/endpoint2')

    expect(mockFetch).toHaveBeenNthCalledWith(1, '/endpoint1')
    expect(mockFetch).toHaveBeenNthCalledWith(2, '/endpoint2')
    expect(result1).toEqual(mockData1)
    expect(result2).toEqual(mockData2)
  })

  it('deve lidar com erros da API e logar no console', async () => {
    const error = new Error('API Error')
    mockFetch.mockRejectedValue(error)

    const result = await useApi('/error-endpoint')

    expect(mockFetch).toHaveBeenCalledWith('/error-endpoint')
    expect(console.error).toHaveBeenCalledWith('API fetch error:', error)
    expect(result).toBeUndefined()
  })

  it('deve lidar com diferentes tipos de erro', async () => {
    const networkError = new Error('Network Error')
    const serverError = new Error('Server Error')
    
    mockFetch
      .mockRejectedValueOnce(networkError)
      .mockRejectedValueOnce(serverError)

    const result1 = await useApi('/network-error')
    const result2 = await useApi('/server-error')

    expect(console.error).toHaveBeenCalledWith('API fetch error:', networkError)
    expect(console.error).toHaveBeenCalledWith('API fetch error:', serverError)
    expect(result1).toBeUndefined()
    expect(result2).toBeUndefined()
  })

  it('deve retornar dados vazios quando a API retorna null', async () => {
    mockFetch.mockResolvedValue(null)

    const result = await useApi('/null-endpoint')

    expect(mockFetch).toHaveBeenCalledWith('/null-endpoint')
    expect(result).toBeNull()
  })

  it('deve retornar arrays vazios quando a API retorna array vazio', async () => {
    mockFetch.mockResolvedValue([])

    const result = await useApi('/empty-array')

    expect(mockFetch).toHaveBeenCalledWith('/empty-array')
    expect(result).toEqual([])
  })

  it('deve lidar com URLs complexas', async () => {
    const mockData = { data: 'complex' }
    mockFetch.mockResolvedValue(mockData)

    const complexUrl = '/api/v1/creditos/123?include=details&format=json'
    const result = await useApi(complexUrl)

    expect(mockFetch).toHaveBeenCalledWith(complexUrl)
    expect(result).toEqual(mockData)
  })
})
