import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import IndexPage from '../../app/pages/index.vue'

// Mock dos composables do Nuxt
vi.mock('#app', () => ({
  useRuntimeConfig: () => ({
    public: {
      apiUrl: 'http://localhost:3000/api'
    }
  })
}))

// Mock do useApi com factory function
const mockGet = vi.fn()
vi.mock('~/composables/useApi', () => ({
  useApi: () => ({
    get: mockGet,
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  })
}))

// Mock dos outros composables
vi.mock('~/composables/useDate', () => ({
  useDate: () => vi.fn((date) => '01/01/2024')
}))

vi.mock('~/composables/useCurrency', () => ({
  useCurrency: () => vi.fn((value) => 'R$ 1.000,00')
}))

vi.mock('~/composables/usePercentage', () => ({
  usePercentage: () => vi.fn((value) => '10,00%')
}))

describe('Index Page Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar a página principal', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          SearchForm: true,
          Grid: true,
          Dialog: true,
          CreditDetail: true
        }
      }
    })

    expect(wrapper.exists()).toBe(true)
  })

  it('deve ter componentes principais', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          SearchForm: true,
          Grid: true,
          Dialog: true,
          CreditDetail: true
        }
      }
    })

    // Verifica se a página renderiza sem erros
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.html()).toContain('stub')
  })
})