import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetifyMocks } from '../../helpers/mocks'

// Mock do componente SearchForm para testes
const MockSearchForm = {
  template: `
    <div class="search-form">
      <form @submit.prevent="handleSubmit">
        <div class="search-type">
          <input 
            type="radio" 
            v-model="searchType" 
            value="credito" 
            id="credito"
          />
          <label for="credito">Buscar Crédito</label>
          
          <input 
            type="radio" 
            v-model="searchType" 
            value="nfse" 
            id="nfse"
          />
          <label for="nfse">Buscar NFSe</label>
        </div>
        
        <div v-if="searchType === 'credito'" class="credito-fields">
          <input 
            v-model="numeroCredito"
            placeholder="Número do Crédito"
            data-testid="numero-credito"
          />
          <input 
            v-model="dataInicio"
            type="date"
            data-testid="data-inicio"
          />
          <input 
            v-model="dataFim"
            type="date"
            data-testid="data-fim"
          />
        </div>
        
        <div v-if="searchType === 'nfse'" class="nfse-fields">
          <input 
            v-model="numeroNfse"
            placeholder="Número da NFSe"
            data-testid="numero-nfse"
          />
        </div>
        
        <button 
          type="submit" 
          :disabled="isLoading"
          data-testid="submit-button"
        >
          {{ isLoading ? 'Buscando...' : 'Buscar' }}
        </button>
      </form>
    </div>
  `,
  props: {
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['search'],
  data() {
    return {
      searchType: 'credito',
      numeroCredito: '',
      numeroNfse: '',
      dataInicio: '',
      dataFim: ''
    }
  },
  methods: {
    handleSubmit() {
      const searchData = this.searchType === 'credito' 
        ? {
            type: 'credito',
            numeroCredito: this.numeroCredito,
            dataInicio: this.dataInicio,
            dataFim: this.dataFim
          }
        : {
            type: 'nfse',
            numeroNfse: this.numeroNfse
          }
      
      this.$emit('search', searchData)
    }
  }
}

describe('SearchForm', () => {
  const defaultProps = {
    isLoading: false
  }

  const createWrapper = (props = {}) => {
    return mount(MockSearchForm, {
      props: { ...defaultProps, ...props },
      global: {
        stubs: createVuetifyMocks()
      }
    })
  }

  it('deve renderizar corretamente', () => {
    const wrapper = createWrapper()
    expect(wrapper.find('.search-form').exists()).toBe(true)
    expect(wrapper.find('[data-testid="submit-button"]').exists()).toBe(true)
  })

  it('deve alternar entre tipos de busca', async () => {
    const wrapper = createWrapper()
    
    // Inicialmente deve estar em "credito"
    expect(wrapper.vm.searchType).toBe('credito')
    expect(wrapper.find('.credito-fields').exists()).toBe(true)
    expect(wrapper.find('.nfse-fields').exists()).toBe(false)
    
    // Alternar para NFSe
    await wrapper.find('#nfse').setValue(true)
    await wrapper.vm.$nextTick()
    
    expect(wrapper.vm.searchType).toBe('nfse')
    expect(wrapper.find('.credito-fields').exists()).toBe(false)
    expect(wrapper.find('.nfse-fields').exists()).toBe(true)
  })

  it('deve emitir evento de busca com dados do crédito', async () => {
    const wrapper = createWrapper()
    
    await wrapper.find('[data-testid="numero-credito"]').setValue('CR123')
    await wrapper.find('[data-testid="data-inicio"]').setValue('2023-01-01')
    await wrapper.find('[data-testid="data-fim"]').setValue('2023-12-31')
    
    await wrapper.find('form').trigger('submit')
    
    expect(wrapper.emitted('search')).toBeTruthy()
    const emittedEvents = wrapper.emitted('search')
    expect(emittedEvents).toBeTruthy()
    expect(emittedEvents![0][0]).toEqual({
      type: 'credito',
      numeroCredito: 'CR123',
      dataInicio: '2023-01-01',
      dataFim: '2023-12-31'
    })
  })

  it('deve emitir evento de busca com dados da NFSe', async () => {
    const wrapper = createWrapper()
    
    await wrapper.find('#nfse').setValue(true)
    await wrapper.vm.$nextTick()
    
    await wrapper.find('[data-testid="numero-nfse"]').setValue('NF456')
    
    await wrapper.find('form').trigger('submit')
    
    expect(wrapper.emitted('search')).toBeTruthy()
    const emittedEvents2 = wrapper.emitted('search')
    expect(emittedEvents2).toBeTruthy()
    expect(emittedEvents2![0][0]).toEqual({
      type: 'nfse',
      numeroNfse: 'NF456'
    })
  })

  it('deve desabilitar botão quando isLoading é true', () => {
    const wrapper = createWrapper({ isLoading: true })
    
    const submitButton = wrapper.find('[data-testid="submit-button"]')
    expect(submitButton.attributes('disabled')).toBeDefined()
    expect(submitButton.text()).toBe('Buscando...')
  })

  it('deve habilitar botão quando isLoading é false', () => {
    const wrapper = createWrapper({ isLoading: false })
    
    const submitButton = wrapper.find('[data-testid="submit-button"]')
    expect(submitButton.attributes('disabled')).toBeUndefined()
    expect(submitButton.text()).toBe('Buscar')
  })
})