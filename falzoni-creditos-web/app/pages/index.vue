<template>
  <SearchForm v-if="creditos.length === 0 && !credito" @search-submitted="onSearchSubmitted" :is-loading="isLoading" />
  <Grid v-if="creditos.length > 0" :creditos="creditos" @back-emitter="clearGrid" />
  <CreditDetail v-if="credito" :credito="credito" @back-emitter="clearCard" />
  <Dialog :is-active="dialog.isActive" :title="dialog.title" :content="dialog.content" @close-dialog="closeDialog" />
</template>

<script setup lang="ts">
import CreditDetail from '~/components/CreditDetail.vue';
import Grid from '~/components/Grid.vue';
import SearchForm from '~/components/SearchForm.vue';
import { useApi } from '~/composables/useApi';
import type Credito from '~/interfaces/credito';

const creditos = ref<Credito[]>([]);
const credito = ref<Credito | null>(null);
const dialog = reactive({
  isActive: false,
  title: '',
  content: ''
})
const isLoading = ref(false);

const config = useRuntimeConfig()

async function onSearchSubmitted(data: any): Promise<void> {
  if (data.searchType === "nfse") {
    await searchByNFse(data.searchValue);
  } else {
    await searchByNumeroCredito(data.searchValue);
  }
}

async function searchByNFse(numeroNfse: string): Promise<void> {
  creditos.value = [];
  try {
    isLoading.value = true;
    const result = await useApi(`${config.public.apiUrl}/creditos/${numeroNfse}`);
    if (result.length > 0) {
      isLoading.value = false;
      creditos.value = result;
      return;
    }
    setTimeout(() => {
      isLoading.value = false;
      showDialog("Aviso", "Nenhum crédito encontrado para o NFS-e informado.");
    }, 1000);
  } catch (error: any) {
    console.error('Erro na pesquisa:', error);
    showDialog("Erro", error.message);
  }
}

async function searchByNumeroCredito(numeroCredito: string): Promise<void> {
  try {
    isLoading.value = true;
    const result = await useApi(`${config.public.apiUrl}/creditos/credito/${numeroCredito}`);
    console.log(result);
    if (result) {
      isLoading.value = false;
      credito.value = result;
      return;
    }

    setTimeout(() => {
      isLoading.value = false;
      showDialog("Erro", "Crédito não encontrado.");
    }, 1000);
  } catch (error: any) {
    isLoading.value = false;
    console.error('Erro na pesquisa:', error);
    showDialog("Erro", error.message);
  }
}

const showDialog = (title: string, message: string): void => {
  dialog.isActive = true;
  dialog.title = title;
  dialog.content = message;
}

const clearGrid = () => {
  creditos.value = [];
}

const clearCard = () => {
  credito.value = null;
}

const closeDialog = () => {
  dialog.isActive = false;
}
</script>