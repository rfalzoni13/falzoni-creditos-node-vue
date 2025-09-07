<template>
  <NuxtLayout>
    <v-app>
      <v-app-bar :elevation="2" color="#85ee97cb" scroll-behavior="hide" scroll-threshold="10">
        <v-app-bar-title class="app-bar-title">Falzoni Créditos</v-app-bar-title>
      </v-app-bar>
      <NuxtPage />
      <v-footer>
        <div class="container-footer">
          <p>© 2025 Falzoni Créditos. Todos os direitos reservados.</p>
        </div>
      </v-footer>
    </v-app>
  </NuxtLayout>
</template>

<style lang="less">
html {
  body {
    margin: 0;
    padding: 0;

    .app-bar-title {
      color: #004d0dff;
    }

    .v-card--variant-flat {
      text-align: center;
      width: @width-md !important;
      border-radius: @border-radius-lg !important;

      .v-card-title {
        display: flex;
        font-size: 1.5rem;
        font-weight: 500;
      }
      
      .v-card-text {
        background-color: @background-light;
        padding: 20px;
      }

      .v-icon {
        font-size: 1.7rem;
      }

      .v-card-subtitle {
        opacity: @opacity-high;
        font-size: 1rem;
      }
    }

    .v-card--variant-elevated {
      border-radius: @border-radius-lg !important;

      .v-card-title {
        display: flex;
        align-items: center;
        font-size: 1.5rem;
        font-weight: 500;
      }

      .v-icon {
        font-size: 1.7rem;
      }

      .v-card-subtitle {
        color: rgba(255, 255, 255);
        opacity: @opacity-high;
        font-size: 1rem;
      }
    }

    .v-footer {
      margin-top: 125px !important;
      background-color: #f5f5f5 !important;
      border-top: 1px solid #e0e0e0 !important;

      .container-footer {
        margin: auto @margin-xl;
        max-width: @width-full !important;
        
        p {
          .font-style(@font-size-sm, @font-weight-light, @text-secondary);
        }
      }

    }
  }
}
</style>