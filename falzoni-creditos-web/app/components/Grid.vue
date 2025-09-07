<template>
    <div class="container my-15">
        <v-card class="mx-auto bg-secondary" prepend-icon="mdi-currency-usd">
            <template v-slot:title>
                <span class="font-weight-black">Lista de Créditos</span>
            </template>

            <v-card-text class="bg-white pt-4 px-0">
                <v-data-table class="full-width-table" :items="creditos" :headers="headers" striped="odd"
                    hide-default-footer>
                    <template v-slot:item="{ item }">
                        <tr class="text-no-wrap">
                            <td>{{ item.numeroCredito }}</td>
                            <td>{{ item.numeroNfse }}</td>
                            <td>{{ useDate(item.dataConstituicao) }}</td>
                            <td class="currency-cell">{{ useCurrency(item.valorIssqn) }}</td>
                            <td>{{ item.tipoCredito }}</td>
                            <td><v-icon :icon="item.simplesNacional ? 'mdi-check-circle' : 'mdi-cancel'"
                                    :color="item.simplesNacional ? 'green' : 'red'" /></td>
                            <td class="percentage-cell">{{ usePercentage(item.aliquota) }}</td>
                            <td class="currency-cell">{{ useCurrency(item.valorFaturado) }}</td>
                            <td class="currency-cell">{{ useCurrency(item.valorDeducao) }}</td>
                            <td class="currency-cell">{{ useCurrency(item.baseCalculo) }}</td>
                        </tr>
                    </template>
                </v-data-table>
                <div class="button-container px-4 d-flex justify-lg-end">
                    <v-btn color="secondary" @click="emit('back-emitter')">
                        Voltar
                    </v-btn>
                </div>
            </v-card-text>
        </v-card>
    </div>
</template>

<script setup lang="ts">
import type { DeepReadonly } from 'vue';
import type { DataTableHeader } from 'vuetify';
import type { ItemType } from 'vuetify/lib/components/VList/VList.mjs';
import type Credito from '~/interfaces/credito';

const emit = defineEmits(['back-emitter'])

defineProps({
    creditos: {
        type: Array as PropType<Credito[]>,
        required: false
    }
});

const headers: DeepReadonly<DataTableHeader<ItemType<any>>[]> = [
    { title: 'Número do Crédito', value: 'numeroCredito' },
    { title: 'Número da NFSe', value: 'numeroNfse' },
    { title: 'Data de Constituição', value: 'dataConstituicao' },
    { title: 'Valor do ISSQN', value: 'valorIssqn', align: 'end' },
    { title: 'Tipo de Crédito', value: 'tipoCredito' },
    { title: 'Simples Nacional', value: 'simplesNacional' },
    { title: 'Alíquota', value: 'aliquota', align: 'end' },
    { title: 'Valor Faturado', value: 'valorFaturado', align: 'end' },
    { title: 'Valor Dedução', value: 'valorDeducao', align: 'end' },
    { title: 'Base de Cálculo', value: 'baseCalculo', align: 'end' }
];

</script>

<style lang="less" scoped>
.container {
    padding: @padding-xl @padding-xl;
    .container-full-width;

    .button-container {
        margin-top: @margin-md;
    }

    .full-width-table {
        width: @width-full;
        min-width: @min-width-table-large;
    }

    .elevation-z8 {
        .elevation('lg');
    }

    .text-no-wrap {
        white-space: nowrap;
    }

    .percentage-cell {
        text-align: center;
        font-weight: @font-weight-semibold;
    }

    .currency-cell {
        text-align: right;
        font-weight: @font-weight-medium;
    }

    .text-success {
        color: @success-color;
    }

    .text-danger {
        color: @error-color;
    }

    .respond-to('md') {
        .grid-container {
            padding: @padding-sm;
        }

        .full-width-table {
            min-width: @min-width-table;
        }

        .elevation-z8 {
            overflow-x: scroll;
        }
    }
}
</style>