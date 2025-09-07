// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL
    }
  },
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    moduleOptions: {
      /* module specific options */
      importComposables: true,
      prefixComposables: true,
      styles: true
    },
    vuetifyOptions: {
      /* vuetify options */
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        less: {
          // Opções globais do LESS podem ser adicionadas aqui
          additionalData: `
            @import "@/assets/_variables.less";
            @import "@/assets/_functions.less";
            @import "@/assets/_utilities.less";`,
        }
      }
    }
  }
})