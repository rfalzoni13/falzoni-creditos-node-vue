<template>
  <div class="container">
    <v-card class="search-card bg-container mx-auto" subtitle="Busque por número de NFSe ou número do crédito" variant="flat">
      <template v-slot:title>
        <span class="font-weight-light mx-auto">Pesquisa de Créditos</span>
      </template>
      <v-card-text class="search-form py-10 px-10">
        <v-form @submit.prevent="onSubmit" >
          <v-select label="Tipo de Busca" :items="searchOptions" item-title="viewValue" item-value="value"
            :rules="searchTypeRules" v-model="formData.searchType" variant="outlined"></v-select>
          <v-text-field class="mb-2 mt-5" v-model="formData.searchValue" :rules="searchValueRules" label="Valor da Busca"
            variant="outlined" />
          <div class="button-container">
            <v-btn color="secondary" variant="outlined" @click="clearForm">Limpar</v-btn>
            <v-btn color="primary" :loading="loadButton" :disabled="!formData.searchType && !formData.searchValue" type="submit">Enviar</v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
const emit = defineEmits(['search-submitted'])
const loadButton = ref(false);

const props = defineProps({
  isLoading: {
    type: Boolean,
    required: true
  }
})

watch(() => props.isLoading, (newValue) => {
    loadButton.value = newValue;
})

const searchOptions = ref<any[]>([]);

const searchTypeRules = [
  (value: any) => {
    if (value) return true
    return 'Tipo de busca é obrigatório.'
  },
]

const searchValueRules = [
  (value: any) => {
    if (value) return true
    return 'Valor da busca é obrigatório.'
  },
]

onBeforeMount(() => {
  searchOptions.value = [
    { value: 'nfse', viewValue: 'Número de NFSe' },
    { value: 'credito', viewValue: 'Número do Crédito' }
  ]
})

const formData = reactive<any>({})

const clearForm = () => {
  formData.searchType = '';
  formData.searchValue = '';
}

const onSubmit = () => {
  emit('search-submitted', formData);
}

</script>

<style lang="less" scoped>
.container {
  .container-centered;

  .bg-container {
    background-color: @background-primary;
  }
}

.search-card {
  max-width: @width-xxl;
  width: @width-full;
}

.search-form {
  padding: 32px;
  .form-container;
}

.full-width {
  .form-field;
  margin-bottom: 0;
}

.button-container {
  .flex-center;
  gap: @gap-md;
  margin-top: @margin-lg;
  
  .v-btn {
    min-width: 120px;
  }
}

.respond-to('sm') {
  .container {
    padding: @padding-sm;
  }

  .search-card {
    padding: @padding-lg;
    max-width: 100%;
  }

  .button-container {
    flex-direction: column;
    gap: @gap-sm;
    
    .v-btn {
      width: 100%;
    }
  }
}
</style>