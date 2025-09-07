import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Dialog from '../../../app/components/Dialog.vue'

describe('Dialog Component', () => {
  it('deve renderizar com props corretas', () => {
    const wrapper = mount(Dialog, {
      props: {
        title: 'Título de Teste',
        content: 'Conteúdo de teste',
        isActive: true
      },
      global: {
        stubs: {
          VDialog: true,
          VCard: true,
          VCardText: true,
          VCardActions: true,
          VBtn: true,
          VSpacer: true
        }
      }
    })

    expect(wrapper.exists()).toBe(true)
    expect(wrapper.props('title')).toBe('Título de Teste')
    expect(wrapper.props('content')).toBe('Conteúdo de teste')
    expect(wrapper.props('isActive')).toBe(true)
  })

  it('deve aceitar título vazio', () => {
    const wrapper = mount(Dialog, {
      props: {
        title: '',
        content: 'Conteúdo',
        isActive: false
      },
      global: {
        stubs: {
          VDialog: true,
          VCard: true,
          VCardText: true,
          VCardActions: true,
          VBtn: true,
          VSpacer: true
        }
      }
    })

    expect(wrapper.props('title')).toBe('')
  })

  it('deve aceitar conteúdo vazio', () => {
    const wrapper = mount(Dialog, {
      props: {
        title: 'Título',
        content: '',
        isActive: false
      },
      global: {
        stubs: {
          VDialog: true,
          VCard: true,
          VCardText: true,
          VCardActions: true,
          VBtn: true,
          VSpacer: true
        }
      }
    })

    expect(wrapper.props('content')).toBe('')
  })

  it('deve definir propriedades corretas', () => {
    const wrapper = mount(Dialog, {
      props: {
        title: 'Teste de Propriedades',
        content: 'Conteúdo das propriedades',
        isActive: false
      },
      global: {
        stubs: {
          VDialog: true,
          VCard: true,
          VCardText: true,
          VCardActions: true,
          VBtn: true,
          VSpacer: true
        }
      }
    })

    expect(wrapper.vm.title).toBe('Teste de Propriedades')
    expect(wrapper.vm.content).toBe('Conteúdo das propriedades')
    expect(wrapper.vm.isActive).toBe(false)
  })
})
