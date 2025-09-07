<template>
    <div class="container my-15">
        <v-card class="mx-auto bg-primary" prepend-icon="mdi-credit-card" subtitle="Número: 123456" width="800">
            <template v-slot:title>
                <span class=" font-weight-black">Detalhes do Crédito</span>
            </template>

            <v-card-text class="bg-white pt-4">
                <div class="credit-info-grid">
                    <div class="info-section">
                        <h3 class="section-title">
                            <v-icon icon="mdi-information-outline"></v-icon>
                            Informações Básicas
                        </h3>
                        <div class="info-item">
                            <label>Número do Crédito:</label>
                            <span class="value">{{ props.credito!.numeroCredito }}</span>
                        </div>

                        <div class="info-item">
                            <label>Número NFSE:</label>
                            <span class="value">{{ props.credito!.numeroNfse }}</span>
                        </div>

                        <div class="info-item">
                            <label>Data de Constituição:</label>
                            <span class="value">{{ useDate(props.credito!.dataConstituicao) }}</span>
                        </div>

                        <div class="info-item">
                            <label>Tipo de Crédito:</label>
                            <span class="value">{{ props.credito!.tipoCredito }}</span>
                        </div>

                        <div class="info-item">
                            <label>Simples Nacional:</label>
                            <span class="value">{{ props.credito!.simplesNacional ? 'Sim' : 'Não' }}</span>
                        </div>
                    </div>

                    <v-divider vertical />

                    <div class="info-section">
                        <h3 class="section-title">
                            <v-icon icon="mdi-cash"></v-icon>
                            Valores Financeiros
                        </h3>

                        <div class="info-item highlight">
                            <label>Valor ISSQN:</label>
                            <span class="value currency-highlight">{{ useCurrency(props.credito!.valorIssqn) }}</span>
                        </div>

                        <div class="info-item">
                            <label>Alíquota:</label>
                            <span class="value">{{ usePercentage(props.credito!.aliquota) }}</span>
                        </div>

                        <div class="info-item">
                            <label>Valor Faturado:</label>
                            <span class="value">{{ useCurrency(props.credito!.valorFaturado) }}</span>
                        </div>

                        <div class="info-item">
                            <label>Valor Dedução:</label>
                            <span class="value deduction">{{ useCurrency(props.credito!.valorDeducao) }}</span>
                        </div>

                        <div class="info-item">
                            <label>Base de Cálculo:</label>
                            <span class="value">{{ useCurrency(props.credito!.baseCalculo) }}</span>
                        </div>
                    </div>
                </div>
                <v-divider />
                <div class="summary-section">
                    <h3 class="section-title">
                        <v-icon icon="mdi-receipt-text-outline" />
                        Resumo do Cálculo
                    </h3>
                    <div class="calculation-formula">
                        <span class="formula-text">
                            Base de Cálculo ({{ useCurrency(props.credito!.baseCalculo) }}) ×
                            Alíquota ({{ usePercentage(props.credito!.aliquota) }}) =
                            <strong>{{ useCurrency(props.credito!.baseCalculo * props.credito!.aliquota / 100) }}</strong>
                        </span>
                    </div>
                </div>
                <div class="button-container d-flex justify-lg-end">
                    <v-btn color="primary" @click="emit('back-emitter')">
                        Voltar
                    </v-btn>
                </div>
            </v-card-text>
        </v-card>
    </div>
</template>

<script lang="ts" setup>
import type Credito from '~/interfaces/credito';

const emit = defineEmits(['back-emitter'])

const props = defineProps<{
  credito: Credito | null;
}>();
</script>

<style lang="less" scoped>
.container {
    padding: @padding-xxl;

    .credit-detail-card {
        margin: @margin-lg auto;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
        border-radius: @border-radius-xl;
    }

    .credit-info-grid {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        gap: 32px;
        padding: 10px;
        margin-bottom: 24px;

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
            gap: 24px;

            .vertical-divider {
                display: none;
            }
        }
    }

    .info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #f5f5f5;

        &:last-child {
            border-bottom: none;
        }

        &.highlight {
            background: linear-gradient(90deg, #e8f5e8 0%, #f0f8f0 100%);
            margin: 0 -16px;
            padding: 12px 16px;
            border-radius: 8px;
            border: 1px solid #c8e6c9;
        }

        label {
            font-weight: 500;
            color: #666;
            flex: 1;
        }

        .value {
            font-weight: 600;
            color: #333;

            &.currency-highlight {
                color: #2e7d32;
                font-size: 1.1rem;
            }

            &.deduction {
                color: #d32f2f;
            }
        }
    }

    .summary-section {
        padding: 20px;
        border-radius: 8px;

        .section-title {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #1976d2;
            font-size: 1.2rem;
            font-weight: 500;
            margin-bottom: 16px;

            .v-icon {
                font-size: 1.4rem;
                width: 1.4rem;
                height: 1.4rem;
            }
        }

        .calculation-formula {
            .formula-text {
                font-size: 1.1rem;
                color: #555;
                line-height: 1.5;

                strong {
                    color: #2e7d32;
                    font-size: 1.2rem;
                }
            }
        }
    }
    .button-container {
        margin-top: @margin-lg;
    }
}
</style>