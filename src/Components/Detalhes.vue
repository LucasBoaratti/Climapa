<script setup lang="ts">

import { useClima } from '@/Composables/useClima';
import { obterIconeClima } from '@/Utils/IconeClima';
import { formatarHora } from '@/Utils/FormatarHora';
import { formatarData } from '@/Utils/FormatarData';
import TooltipHoras from './TooltipHoras.vue';
import { computed, defineEmits, ref, watch } from 'vue';
import { X, ChevronLeft, ChevronRight } from '@lucide/vue';

const { tempo, erro, loading, nomeLocal } = useClima();

const horasVisiveis = 5;
const indiceInicio = ref(0);

// Emitindo um evento para fechar o painel de clima por hora
const emit = defineEmits<{
    (e: "fechar"): void,
}>();

watch(tempo, () => {
    indiceInicio.value = 0;
});

// Buscando e formatando a data de hoje a partir da previsão
const dataHoje = computed(() => {
    const dataIso = tempo.value?.dias[0]?.data;

    if (!dataIso) {
        return "";
    }

    return formatarData(dataIso).dataCurta;
});

const horasExibidas = computed(() => {
    if (!tempo.value?.horas) return [];

    return tempo.value.horas.slice(indiceInicio.value, indiceInicio.value + horasVisiveis);
});

const podeVoltar = computed(() => indiceInicio.value > 0);

const podeAvancar = computed(() => {
    if (!tempo.value?.horas) return false;

    return indiceInicio.value + horasVisiveis < tempo.value.horas.length;
});

function voltar() {
    if (podeVoltar.value) {
        indiceInicio.value = Math.max(0, indiceInicio.value - horasVisiveis);
    }
}

function avancar() {
    if (podeAvancar.value && tempo.value?.horas) {
        const proximoIndice = indiceInicio.value + horasVisiveis;

        const maxIndice = Math.max(0, tempo.value.horas.length - horasVisiveis);

        indiceInicio.value = Math.min(maxIndice, proximoIndice);
    }
}

</script>

<template>
    <section>
        <div v-if="tempo || loading || erro" class="containerClimaHoras">
            <p v-if="loading">Carregando...</p>
            <p v-if="erro">Erro ao carregar clima.</p>
            <div class="fecharModal">
                <h2>Previsão de hora em hora, do dia {{ dataHoje }}, para {{ nomeLocal ?? "Local sem nome" }}</h2>
                <X color="#fff" :size="20" @click="emit('fechar')" style="cursor: pointer;"/>
            </div>
            <hr>
            <div class="carrosselHoras">
                <button 
                    type="button" 
                    class="botaoNavegacao" 
                    :disabled="!podeVoltar" 
                    @click="voltar"
                    aria-label="Horários anteriores"
                >
                    <ChevronLeft class="iconeNavegacao" :size="28" color="#fff" />
                </button>
                <div class="listaHoras">
                    <div v-for="hora in horasExibidas" :key="hora.horario" class="climaHora">
                        <p class="horario" style="cursor: pointer;">{{ formatarHora(hora.horario).horaCompleta }}</p>
                        <span class="icone">{{ obterIconeClima(hora.codigoClima).icone }}</span>
                        <h2 class="temperatura">{{ hora.temperatura }}°C</h2>
                        <div class="dadosChuva">
                            <p v-if="hora.chanceChuva != null">☔ {{ hora.chanceChuva }}%</p>
                            <p>💨 {{ hora.velocidadeVento }}km/h</p>
                            <p>💧 {{ hora.umidade }}%</p>
                        </div>
                         <!-- Abrindo um tooltip se o usuário passar o mouse por cima -->
                        <TooltipHoras
                            :sensacao-termica="hora.sensacaoTermica"
                            :precipitacao="hora.precipitacao"
                            :rajadas-vento="hora.rajadasVento"
                            :velocidade-vento="hora.velocidadeVento"
                            :cobertura-nuvens="hora.coberturaNuvens"
                            :visibilidade="hora.visibilidade"
                            :pressao-mar="hora.pressaoMar"
                            :ponto-orvalho="hora.pontoOrvalho"
                        >
                            <p>Ver mais detalhes</p>
                        </TooltipHoras>
                    </div>
                </div>
                <button 
                    type="button" 
                    class="botaoNavegacao" 
                    :disabled="!podeAvancar" 
                    @click="avancar"
                    aria-label="Próximos horários"
                >
                    <ChevronRight class="iconeNavegacao" :size="28" color="#fff" />
                </button>
            </div>
        </div>
    </section>
</template>

<style lang="scss" scoped>

.containerClimaHoras {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-radius: 25px;
    padding: 10px;
    overflow-wrap: anywhere;
    isolation: isolate;
    background: 
        radial-gradient(110% 55% at 0% 100%, rgba(167, 243, 208, 0.35), transparent 60%),
        radial-gradient(70% 40% at 50% 115%, rgba(255, 255, 255, 0.55), transparent 70%),
        linear-gradient(160deg, rgba(74, 172, 127, 0.9), rgba(46, 139, 97, 0.88) 45%, rgba(31, 102, 70, 0.92) 100%);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    border: 1px solid rgba(255, 255, 255, 0.45);
    box-shadow: 
        0 20px 40px rgba(10, 50, 30, 0.35),
        inset 0 1px 0 rgba(255, 255, 255, 0.6),
        inset 0 0 40px rgba(255, 255, 255, 0.12);

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background: linear-gradient(225deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.08) 28%, transparent 45%);
        border-radius: 25px;
    }

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background: 
            linear-gradient(270deg, rgba(255, 255, 255, 0.28), transparent 7%),
            linear-gradient(90deg, rgba(255, 255, 255, 0.18), transparent 5%);
        border-radius: 25px;
    }

    > * {
        position: relative;
        z-index: 1;
    }

    .fecharModal {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #fff;
        gap: 1rem;
        padding: 10px 0;
    }

    .carrosselHoras {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
    }

    .botaoNavegacao {
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        border: none;
        border-radius: 50%;
        padding: 4px;
        cursor: pointer;
        transition: background-color 0.2s ease, opacity 0.2s ease;

        &:hover:not(:disabled) {
            background-color: rgba(255, 255, 255, 0.2);
        }

        &:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }
    }

    .listaHoras {
        display: flex;
        justify-content: space-around;
        align-items: center;
        flex: 1;
        gap: 0.75rem;
        color: #fff;
        padding: 0.5rem 0;
    }

    .climaHora {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        min-width: 4rem;
        gap: 1rem;
        text-align: center;
    }

    .horario {
        font-size: 0.9rem;
    }

    .icone {
        font-size: 2rem;
    }

    .temperatura {
        font-size: 1.5rem;
    }

    .dadosChuva {
        font-size: 0.85rem;
    }

    .maisDetalhes {
        text-decoration: underline;
        font-size: 1rem;
        cursor: pointer;
    }
}

</style>