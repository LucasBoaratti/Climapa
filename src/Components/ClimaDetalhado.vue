<script setup lang="ts">

import { useClima } from '@/Composables/useClima';
import { obterIconeClima } from '@/Utils/ObterIconeClima';

// Buscando as variáveis da função useClima
const { tempo, loading, erro } = useClima();

</script>

<template>
    <section class="containerClima7dias">
        <div>
            <h1>Previsão de 7 dias</h1>
            
        </div>
        <div>
            
        </div>
    </section>
</template>

<style lang="scss" scoped>
    .containerClima7dias {
        background: linear-gradient(blue, lightblue);
    }
</style>