<script setup lang="ts">

import { ref, withDefaults } from 'vue';

// Definindo as propriedades que irão aparecer no tooltip de dias
const props = withDefaults(defineProps<{
    chanceMaximaChuva: number | null,
    totalChuva: number,
    precipitacaoHoras: number,
    indiceUV: number,
    nascerSol: string,
    porSol: string,
    duracaoDia: string | null,
    duracaoLuzSolar: string | null,
    velocidadeVento: number,
    rajadasVento: number,
    faseLua: string | null,
    nascerLua: string | null,
    porLua: string | null,
    // Propiedade para alinhar o tooltip, dependendo de onde ele é exibido
    alinhamento?: 'esquerda' | 'centro' | 'direita',
}>(), {
    alinhamento: 'centro',
});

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
        <div v-if="tooltipVisivel" role="tooltip" class="tooltip" :class="`alinhamento-${alinhamento}`">
            <div class="dadosHora">
                <p>Chance máxima de chuva:</p>
                <p>{{ chanceMaximaChuva ? chanceMaximaChuva : 0 }}%</p>
            </div>
            <div class="dadosHora">
                <p>Total de chuva previsto:</p>
                <p>{{ totalChuva }}mm</p>
            </div>
            <div class="dadosHora">
                <p>Precipitação em hora:</p>
                <p>{{ precipitacaoHoras }}mm</p>
            </div>
            <div class="dadosHora">
                <p>Índice UV:</p>
                <p>{{ indiceUV }}</p>
            </div>
            <div class="dadosHora">
                <p>Nascer do sol:</p>
                <p>{{ nascerSol }}</p>
            </div>
            <div class="dadosHora">
                <p>Pôr do sol:</p>
                <p>{{ porSol }}</p>
            </div>
            <div class="dadosHora">
                <p>Duração do dia:</p>
                <p>{{ duracaoDia ? duracaoDia : "--" }}</p>
            </div>
            <div class="dadosHora">
                <p>Duração da luz solar:</p>
                <p>{{ duracaoLuzSolar ? duracaoLuzSolar : "--" }}</p>
            </div>
            <div class="dadosHora">
                <p>Velocidade do vento:</p>
                <p>{{ velocidadeVento }}km/h</p>
            </div>
            <div class="dadosHora">
                <p>Rajadas de vento:</p>
                <p>{{ rajadasVento }}km/h</p>
            </div>
            <div class="dadosHora">
                <p>Fase da lua</p>
                <p>{{ faseLua }}</p>
            </div>
            <div class="dadosHora">
                <p>Nascer da lua</p>
                <p>{{ nascerLua ? nascerLua : "Não" }}</p>
            </div>
            <div class="dadosHora">
                <p>Pôr da lua:</p>
                <p>{{ porLua ? porLua : "Não" }}</p>
            </div>
        </div>
    </section>
</template>

<style lang="scss" scoped>

.containerTooltip {
    position: relative;

    .tooltip {
        position: absolute;
        top: calc(100% + 8px);
        background: #ffff00;
        color: #000;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 0.825rem;
        white-space: nowrap;
        z-index: 1000;
        pointer-events: none;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);

        &.alinhamento-centro {
            left: 50%;
            transform: translateX(-50%);
        }

        &.alinhamento-esquerda {
            left: 0;
            transform: none;
        }

        &.alinhamento-direita {
            right: 0;
            left: auto;
            transform: none;
        }
        
        .dadosHora {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1.25rem;
        }
    }
}

</style>