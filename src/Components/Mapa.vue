<script setup lang="ts">

import * as mapboxgl from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useClima } from "@/Composables/useClima";
import Clima from "./Clima.vue";

// Buscando o token
const token = import.meta.env.VITE_MAPBOX_TOKEN;

// Referenciando o container do mapa
const containerMapa = ref<HTMLDivElement | null>(null);

// Chamando a função do clima para exibir as informações no popup
const { getClima, painelClimaAberto } = useClima();

// Instanciando o mapa para ser montado e desmontado
let mapa: mapboxgl.Map | null = null;

// Instanciando um pin para o usuário inseri-lo no mapa após um clique
let pin: mapboxgl.Marker | null = null;

// Caso o painél do clima se feche, o pin sai do mapa
watch(painelClimaAberto, (aberto) => {
    if (!aberto) {
        pin?.remove();
        pin = null;
    }
});

// Montando o componente do mapa
onMounted(() => {
    // Verificando se o container do mapa existe
    if (!containerMapa.value) {
        return;
    }

    // Criando o mapa
    const mapaCriado = new mapboxgl.Map({
        accessToken: token,
        container: containerMapa.value,
        center: [-47.187477, -22.835274],
        style: 'mapbox://styles/mapbox/satellite-streets-v12',
        zoom: 16.5,
        localFontFamily: "Comic Sans MS",
    });

    // Guardando o mapa em uma variável externa para destruir o mapa
    mapa = mapaCriado;

    // Adicionando um pin, após o usuário clicar em qualquer lugar no mapa
    mapaCriado.on("click", (e) => {
        const { lng, lat } = e.lngLat;

        // Verificando se existe um pin
        if (pin) {
            pin.setLngLat([lng, lat]);
        }
        else {
            pin = new mapboxgl.Marker()
            .setLngLat([lng, lat])
            .addTo(mapaCriado);
        }

        void getClima(lat, lng);
    });
});

// Desmontando o componente do mapa e do pin
onBeforeUnmount(() => {
    pin?.remove();
    pin = null;

    mapa?.remove();
    mapa = null;
});

</script>

<template>
    <div ref="containerMapa" class="mapa"></div>

    <Clima/>
</template>

<style lang="scss" scoped>

.mapa {
    width: 100%;
    height: 100vh;
}

</style>