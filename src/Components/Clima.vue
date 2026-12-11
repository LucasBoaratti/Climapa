<script setup lang="ts">

import { useClima } from '@/Composables/useClima';
import { obterIconeClima } from '@/Utils/IconeClima.ts';
import ClimaSeteDias from './ClimaSeteDias.vue';
import { X } from '@lucide/vue';
import { ref, watch } from 'vue';
import Detalhes from './Detalhes.vue';

// Buscando as variáveis retornadas de cada função 
const { tempo, nomeLocal, loading, painelClimaAberto, erro } = useClima();

const exibirComponente = ref<boolean>(false);
const exibirDetalhes = ref<boolean>(false);

// Garantindo que o painel foi aberto antes de exibir o componente
watch(painelClimaAberto, (aberto) => {
    if (!aberto) {
        exibirComponente.value = false;
    }
});

</script>

<template>
    <div class="containerPaineis">
        <aside v-if="painelClimaAberto && (loading || erro || tempo)" class="painelClima">
            <p v-if="loading">Carregando...</p>
            <p v-else-if="erro">{{ erro }}</p>
            <div v-else-if="tempo">
                <div class="fecharModal">
                    <h1>{{ nomeLocal ?? "Local sem nome" }}</h1>
                    <X color="#000" :size="20" @click="painelClimaAberto = false; exibirComponente = false" style="cursor: pointer;"/>
                </div>
                <div class="iconeTemperatura">
                    <h2>{{ obterIconeClima(tempo.momento.codigoClima, tempo.momento.ehDia).icone }}</h2>
                    <h2>{{ obterIconeClima(tempo.momento.codigoClima, tempo.momento.ehDia).descricao }}</h2>
                </div>
                <div class="dadosMomento">
                    <p style="font-weight: bold;">Temperatura:</p>
                    <p>{{ tempo.momento.temperatura }}°C</p>
                </div>
                <div class="dadosMomento">
                    <p>Sensação térmica:</p>
                    <p>{{ tempo.momento.sensacaoTermica }}°C</p>
                </div>
                <div class="dadosMomento">
                    <p>Umidade:</p>
                    <p>{{ tempo.momento.umidade }}%</p>
                </div>
                <div class="dadosMomento">
                    <p>Velocidade do vento:</p>
                    <p>{{ tempo.momento.velocidadeVento }}km/h</p>
                </div>
                <div class="dadosMomento">
                    <p>Chuva acumulada:</p>
                    <p>{{ tempo.momento.precipitacao }}mm</p>
                </div>
                <div class="dadosMomento">
                    <p>Rajadas de vento:</p>
                    <p>{{ tempo.momento.rajadasVento }}km/h</p>
                </div>
                <div class="dadosMomento">
                    <p>Cobertura de nuvens:</p>
                    <p>{{ tempo.momento.coberturaNuvens }}%</p>
                </div>
                <div class="dadosMomento">
                    <p>Pressão do ar:</p>
                    <p>{{ tempo.momento.pressaoMar }}hPa</p>
                </div>
                <div class="botoes">
                    <button type="button" class="botao" @click="exibirDetalhes = !exibirDetalhes">{{ !exibirDetalhes ? "Ver detalhes" : "Fechar"}}</button>
                    <button type="button" class="botao" @click="exibirComponente = !exibirComponente">{{ !exibirComponente ? "Previsão para 7 dias" : "Fechar" }}</button>
                </div>
            </div>
        </aside>

        <!-- Exibindo o componente apenas se o usuário clicar no botão -->
        <ClimaSeteDias v-if="painelClimaAberto && exibirComponente" @fechar="exibirComponente = false"/>

        <!-- Exibindo o componente de detalhes -->
        <Detalhes v-if="painelClimaAberto && exibirDetalhes" @fechar="exibirDetalhes = false"/>
    </div>
</template>

<style lang="scss" scoped>

.containerPaineis {
    position: absolute;
    top: 1rem;
    left: 1rem;
    z-index: 1000;
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 1rem;
    max-width: calc(100vw - 2rem); // Evitando a ultrapassagem dos cards da tela
    pointer-events: none;

    // Reativa os cliques e interações para os cards e seus elementos internos
    > * {
        pointer-events: auto;
    }

    .painelClima {
        display: flex;
        flex-direction: column;
        padding: 10px;
        background-color: #fff;
        border-radius: 15px;
        max-width: 31.25rem;
        overflow-wrap: anywhere;

        .fecharModal {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
        }

        .iconeTemperatura {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
        }

        .dadosMomento {
            display: flex;
            justify-content: space-between;
            gap: 1.25rem;
            line-height: 1.5625rem;
        }

        .botoes {
            display: flex;
            justify-content: center;
            gap: 1.875rem;
            margin-top: 15px;

            .botao {
                padding: 7px;
                border: none;
                border-radius: 15px;
                background-color: #daa520;
                font-size: 1rem;
                transform: scale(1);
                cursor: pointer;
            }

            .botao:active {
                transform: scale(0.95);
                transition: transform 0.3s ease-in-out;
            }
        }
    }

    // TESTE DO SONAR
    @media (prefers-reduced-motion: reduce) {
        .painelClima .botoes .botao,
        .painelClima .botoes .botao:active {
            transition: none;
            transform: none;
        }
    }
}

</style>