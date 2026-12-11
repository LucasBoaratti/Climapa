<script setup lang="ts">

import { ref } from 'vue';

// Definindo o que irá aparecer no tooltip
const props = defineProps<{
    sensacaoTermica: number,
    precipitacao: number,
    rajadasVento: number,
    velocidadeVento: number,
    coberturaNuvens: number,
    visibilidade: number,
    pressaoMar: number,
    pontoOrvalho: number,
}>();

const tooltipVisivel = ref(false);

</script>

<template>
    <section
        class="containerTooltip"
        @mouseenter="tooltipVisivel = true"
        @mouseleave="tooltipVisivel = false"
        @focusin="tooltipVisivel = true"
        @focusout="tooltipVisivel = false"
        @click="tooltipVisivel = !tooltipVisivel"
    >
        <slot />
        <div v-if="tooltipVisivel" role="tooltip" class="tooltip">
            <div class="dadosHora">
                <p>Sensação térmica:</p>
                <p>{{ sensacaoTermica }}°C</p>
            </div>
            <div class="dadosHora">
                <p>Precipitação:</p>
                <p>{{ precipitacao }}mm</p>
            </div>
            <div class="dadosHora">
                <p>Rajadas de vento:</p>
                <p>{{ rajadasVento }}km/h</p>
            </div>
            <div class="dadosHora">
                <p>Velocidade do vento:</p>
                <p>{{ velocidadeVento }}km/h</p>
            </div>
            <div class="dadosHora">
                <p>Cobertura de nuvens:</p>
                <p>{{ coberturaNuvens }}%</p>
            </div>
            <div class="dadosHora">
                <p>Visibilidade:</p>
                <p>{{ visibilidade }}m</p>
            </div>
            <div class="dadosHora">
                <p>Pressão do mar:</p>
                <p>{{ pressaoMar }}hPa</p>
            </div>
            <div class="dadosHora">
                <p>Ponto de orvalho:</p>
                <p>{{ pontoOrvalho }}°C</p>
            </div>
        </div>
    </section>
</template>

<style lang="scss" scoped>

.containerTooltip {
    position: relative;

    .tooltip {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        background: #d3300f;
        color: #fff;
        padding: 6px 10px;
        border-radius: 6px;
        font-size: 0.875rem;
        white-space: nowrap;
        z-index: 50;
        pointer-events: none;
        
        .dadosHora {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 2rem;
        }
    }
}

</style>