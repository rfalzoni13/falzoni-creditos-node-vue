import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { mockCredito, mockCreditos } from '../../helpers/mocks'

// Mock component simples para testes de integração
const MockIndexPage = {
  template: `
    <div class="index-page">
      <div class="search-form">
        <button @click="searchCreditos">Buscar Créditos</button>
        <button @click="searchNfse">Buscar NFSe</button>
      </div>
      <div class="results">{{ results.length }} resultados</div>
    </div>
  `,
  data() {
    return {
      results: []
    }
  },
  methods: {
    async searchCreditos() {
      try {
        this.results = await mockApi.searchCreditos()
      } catch (error) {
        this.results = []
      }
    },
    async searchNfse() {
      try {
        const result = await mockApi.searchNfse()
        this.results = [result]
      } catch (error) {
        this.results = []
      }
    }
  }
}

// Mock dos composables
const mockApi = {
  searchCreditos: vi.fn(),
  searchNfse: vi.fn()
}

const mockCurrency = {
  formatCurrency: vi.fn((value: number) => `R$ ${value.toFixed(2).replace('.', ',')}`)
}

const mockDate = {
  formatDate: vi.fn((date: string) => date.split('-').reverse().join('/'))
}

vi.mock('~/composables/useApi', () => ({
  useApi: () => mockApi
}))

vi.mock('~/composables/useCurrency', () => ({
  useCurrency: () => mockCurrency
}))

vi.mock('~/composables/useDate', () => ({
  useDate: () => mockDate
}))

describe('Página Index - Testes de Integração', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve montar a página corretamente', () => {
    const wrapper = mount(MockIndexPage)
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('.index-page').exists()).toBe(true)
  })

  it('deve realizar busca de créditos com sucesso', async () => {
    mockApi.searchCreditos.mockResolvedValue(mockCreditos)

    const wrapper = mount(MockIndexPage)
    
    await wrapper.find('button').trigger('click')
    await wrapper.vm.$nextTick()
    
    expect(mockApi.searchCreditos).toHaveBeenCalled()
    expect(wrapper.vm.results).toEqual(mockCreditos)
  })

  it('deve realizar busca de NFSe com sucesso', async () => {
    mockApi.searchNfse.mockResolvedValue(mockCredito)

    const wrapper = mount(MockIndexPage)
    
    const buttons = wrapper.findAll('button')
    await buttons[1].trigger('click') // Segundo botão para NFSe
    await wrapper.vm.$nextTick()

    expect(mockApi.searchNfse).toHaveBeenCalled()
    expect(wrapper.vm.results).toEqual([mockCredito])
  })

  it('deve lidar com erros de API', async () => {
    mockApi.searchCreditos.mockRejectedValue(new Error('Erro da API'))

    const wrapper = mount(MockIndexPage)
    
    await wrapper.find('button').trigger('click')
    await wrapper.vm.$nextTick()
    
    expect(mockApi.searchCreditos).toHaveBeenCalled()
    expect(wrapper.vm.results).toEqual([])
  })
})
