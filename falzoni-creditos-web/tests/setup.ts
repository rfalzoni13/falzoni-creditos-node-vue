import { vi } from 'vitest'
import { config } from '@vue/test-utils'

// Mock global objects
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

// Add Vue composition API to global scope for components
;(global as any).ref = vi.fn((val) => ({ value: val }))
;(global as any).reactive = vi.fn((obj) => obj)
;(global as any).computed = vi.fn((fn) => ({ value: fn() }))
;(global as any).watch = vi.fn()
;(global as any).watchEffect = vi.fn()
;(global as any).onMounted = vi.fn()
;(global as any).onUpdated = vi.fn()
;(global as any).onBeforeMount = vi.fn()
;(global as any).onUnmounted = vi.fn()
;(global as any).nextTick = vi.fn(() => Promise.resolve())
;(global as any).defineEmits = vi.fn(() => vi.fn())
;(global as any).defineProps = vi.fn(() => ({}))

// Add Nuxt functions to global scope
;(global as any).useRuntimeConfig = vi.fn(() => ({
  public: {
    apiUrl: 'http://localhost:3000/api'
  }
}))

// Mock Nuxt runtime config
vi.mock('#app', () => ({
  useRuntimeConfig: () => ({
    public: {
      apiUrl: 'http://localhost:3000/api'
    }
  }),
  $fetch: vi.fn(),
  navigateTo: vi.fn(),
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    go: vi.fn(),
    back: vi.fn(),
    forward: vi.fn()
  }),
  useRoute: () => ({
    params: {},
    query: {},
    path: '/',
    fullPath: '/',
    name: 'index'
  })
}))

// Mock CSS imports
vi.mock('*.css', () => ({}))
vi.mock('*.scss', () => ({}))
vi.mock('*.sass', () => ({}))
vi.mock('*.less', () => ({}))
vi.mock('*.styl', () => ({}))

// Mock Vuetify CSS specifically
vi.mock('vuetify/lib/styles', () => ({}))
vi.mock('vuetify/styles', () => ({}))

// Configure Vue Test Utils globally
config.global.mocks = {
  $t: (key: string) => key, // Mock for internationalization if needed
}

export {}
