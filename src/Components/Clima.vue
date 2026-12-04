<script setup lang="ts">

import { useClima } from '@/Composables/useClima';
import { obterIconeClima } from '@/Utils/ObterIconeClima';

// Buscando as variáveis retornadas da função getClima  
const { tempo, loading, erro } = useClima();

</script>

<template>
    <aside v-if="loading || erro || tempo" class="painelClima">
        <p v-if="loading"">Carregando...</p>
        <p v-else-if="erro">{{ erro }}</p>
        <div v-else-if="tempo">
            <div class="iconeTemperatura">
                <h1>{{ obterIconeClima(tempo.momento.codigoClima, tempo.momento.ehDia).icone }}</h1>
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
                <p>{{ tempo.momento.precipitacao }}%</p>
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
                <button type="button" class="botao">Ver mais detalhes</button>
                <button type="button" class="botao">Previsão para 7 dias</button>
            </div>
        </div>
    </aside>
</template>

<style lang="scss" scoped>

.painelClima {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 1rem;
    left: 1rem;
    z-index: 1000;
    padding: 10px;
    background-color: #fff;
    border-radius: 15px;
    max-width: 31.25rem;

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
        gap: 1.875rem;
        margin-top: 15px;

        .botao {
            padding: 7px;
            border: none;
            border-radius: 15px;
            background-color: #daa520;
            font-size: 1rem;
            cursor: pointer;
        }
    }
}

</style>