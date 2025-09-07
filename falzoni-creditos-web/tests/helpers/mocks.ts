import { vi } from 'vitest'

// Helper para criar mocks reutilizáveis
export const createApiMock = () => {
  return vi.fn()
}

export const createVuetifyMocks = () => ({
  VApp: {
    template: '<div class="v-app"><slot /></div>'
  },
  VMain: {
    template: '<main class="v-main"><slot /></main>'
  },
  VContainer: {
    template: '<div class="v-container"><slot /></div>'
  },
  VCard: {
    template: '<div class="v-card"><div v-if="subtitle" class="v-card-subtitle">{{ subtitle }}</div><slot name="title" /><slot /></div>',
    props: ['subtitle', 'variant', 'title']
  },
  VCardText: {
    template: '<div class="v-card-text"><slot /></div>'
  },
  VCardActions: {
    template: '<div class="v-card-actions"><slot /></div>'
  },
  VForm: {
    template: '<form @submit="$emit(\'submit\', $event)"><slot /></form>',
    emits: ['submit']
  },
  VSelect: {
    template: '<select class="v-select" :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)"><option v-for="item in items" :key="item.value" :value="item.value">{{ item.viewValue || item.title }}</option></select>',
    props: ['label', 'items', 'itemTitle', 'itemValue', 'rules', 'modelValue', 'variant'],
    emits: ['update:modelValue']
  },
  VTextField: {
    template: '<input class="v-text-field" type="text" :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)" />',
    props: ['modelValue', 'rules', 'label', 'variant'],
    emits: ['update:modelValue']
  },
  VBtn: {
    template: '<button class="v-btn" :class="`v-btn--${color}`" :disabled="disabled" :loading="loading" @click="$emit(\'click\')" :type="type"><slot>{{ text }}</slot></button>',
    props: ['color', 'variant', 'disabled', 'loading', 'text', 'type'],
    emits: ['click']
  },
  VDialog: {
    template: '<div class="v-dialog" v-show="modelValue"><slot /></div>',
    props: ['modelValue', 'maxWidth']
  },
  VSpacer: {
    template: '<div class="v-spacer"></div>'
  },
  VDataTable: {
    template: '<div class="v-data-table"><slot /></div>',
    props: ['headers', 'items', 'loading']
  }
})

export const mockCredito = {
  numeroCredito: 'CR001',
  numeroNfse: 'NF123456',
  dataConstituicao: new Date('2023-01-15'),
  valorIssqn: 1500.75,
  tipoCredito: 'Tipo A',
  simplesNacional: true,
  aliquota: 5.5,
  valorFaturado: 30000.00,
  valorDeducao: 500.00,
  baseCalculo: 29500.00
}

export const mockCreditos = [
  mockCredito,
  {
    numeroCredito: 'CR002',
    numeroNfse: 'NF789012',
    dataConstituicao: new Date('2023-02-20'),
    valorIssqn: 2500.50,
    tipoCredito: 'Tipo B',
    simplesNacional: false,
    aliquota: 7.5,
    valorFaturado: 50000.00,
    valorDeducao: 1000.00,
    baseCalculo: 49000.00
  }
]
