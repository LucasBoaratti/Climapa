<script setup lang="ts">

import { useClima } from '@/Composables/useClima';
import { formatarData } from '@/Utils/FormatarData';
import { obterIconeClima } from '@/Utils/IconeClima';
import { X } from '@lucide/vue';
import TooltipDias from './TooltipDias.vue';
import { formatarHora } from '@/Utils/FormatarHora.ts';
import { formatarSegundos } from '@/Utils/FormatarSegundos.ts';
import { obterFaseLua } from '@/Utils/FaseLua.ts';

// Emitindo um evento para fechar o painel de clima
const emit = defineEmits<{
    (e: 'fechar'): void;
}>();

// Buscando as variáveis da função useClima
const { tempo, nomeLocal, loading, erro } = useClima();

</script>

<template>
    <section>
        <div v-if="tempo || loading || erro">
            <p v-if="loading">Carregando clima...</p>
            <p v-else-if="erro">Erro ao buscar clima.</p>
            <div v-else-if="tempo" class="containerClima7dias">
                <div class="fecharModal">
                    <h2>Previsão de 7 dias para {{ nomeLocal ?? "Local sem nome"}}</h2>
                    <X color="#fff" :size="20" @click="emit('fechar')" style="cursor: pointer;"/>
                </div>
                <hr>
                <div class="listaDias">
                    <div v-for="(dia, index) in tempo.dias" :key="dia.data" class="climaSemana">
                        <strong>{{ formatarData(dia.data).diaSemana }}</strong>
                        <p>{{ formatarData(dia.data).dataCurta }}</p>
                        <span class="icone">{{ obterIconeClima(dia.codigoClima).icone }}</span>
                        <h2>{{ dia.temperaturaMaxima }}°C</h2>
                        <p>{{ dia.temperaturaMinima }}°C</p>
                        <TooltipDias
                            :chanceMaximaChuva="dia.chanceMaximaChuva"
                            :totalChuva="dia.totalChuva"
                            :precipitacaoHoras="dia.precipitacaoHoras"
                            :indiceUV="dia.indiceUV"
                            :nascerSol="formatarHora(dia.nascerSol).horaCompleta"
                            :porSol="formatarHora(dia.porSol).horaCompleta"
                            :duracaoDia="dia.duracaoDia != null ? formatarSegundos(dia.duracaoDia).horasMinutos : null"
                            :duracaoLuzSolar="dia.duracaoLuzSolar != null ? formatarSegundos(dia.duracaoLuzSolar).horasMinutos : null"
                            :velocidadeVento="dia.velocidadeVento"
                            :rajadasVento="dia.rajadasVento"
                            :faseLua="dia.faseLua != null ? obterFaseLua(dia.faseLua).descricao : null"
                            :nascerLua="dia.nascerLua ? formatarHora(dia.nascerLua).horaCompleta : null"
                            :porLua="dia.porLua ? formatarHora(dia.porLua).horaCompleta : null"
                            :alinhamento="index <= 1 ? 'esquerda' : index >= tempo.dias.length - 2 ? 'direita' : 'centro'"
                        >
                            <p class="maisDetalhes">Ver mais detalhes</p>
                        </TooltipDias>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss" scoped>
    .containerClima7dias {
        position: relative;
        z-index: 1000;
        display: flex;
        flex-direction: column;
        justify-content: center;
        border-radius: 25px;
        padding: 10px;
        overflow-wrap: anywhere;
        isolation: isolate;
        background: 
            radial-gradient(110% 55% at 0% 100%, rgba(255, 200, 235, 0.35), transparent 60%), // Brilho rosado no canto inferior esquerdo
            radial-gradient(70% 40% at 50% 115%, rgba(255, 255, 255, 0.55), transparent 70%), // Brilho branco na base, no centro
            linear-gradient(160deg, rgba(111, 163, 230, 0.9), rgba(74, 127, 201) 45%, rgba(59, 109, 184, 0.90) 100%);
        backdrop-filter: blur(18px) saturate(140%);
        -webkit-backdrop-filter: blur(18px) saturate(140%); // OBS: estilização pro navegador Safari
        border: 1px solid rgba(255, 255, 255, 0.45);
        box-shadow: 
            0 20px 40px rgba(10, 30, 70, 0.35), // Sombra externa, para o card "flutuar" sobre o mapa;
            inset 0 1px 0 rgba(255, 255, 255, 0.6), // Fio de luz no topo, como reflexo na quina do vidro
            inset 0 0 40px rgba(255, 255, 255, 0.12); // Brilho suave por dentro de todas as bordas
        
            // Reflexo diagonal no canto superior direito
        &::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: 0;
            pointer-events: none; // não atrapalha cliques no conteúdo
            background: linear-gradient(225deg, rgba(255, 255, 255, 0.35) 0%,rgba(255, 255, 255, 0.08) 28%, transparent 45%);
            border-radius: 25px;
        }

        // Brilho nas laterais (mais forte à direita, como na imagem)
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

        // Garante que o conteúdo do card fique por cima dos brilhos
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

        .listaDias {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
            overflow: visible;
            color: #fff;
            padding: 0.5rem 0;
        }

        .climaSemana {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            min-width: 4rem;
            gap: 1rem;
            text-align: center;
        }

        .icone {
            font-size: 2rem;
        }
    }
</style>