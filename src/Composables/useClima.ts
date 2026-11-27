import axios from 'axios';
import { ref } from 'vue';
import { daily, hourly, current } from '@/Utils/Parâmetros';

const tempo = ref<any>(null);
const loading = ref(false);
const erro = ref<string | null>(null);

// Função assíncrona que realiza a chamada do clima
async function getClima(lat: number, lon: number) {
    loading.value = true;
    erro.value = null;

    // Atribuindo todos os parâmetros como string
    const parametros = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        daily: daily.join(","),
        hourly: hourly.join(","),
        current: current.join(","),
        timezone: "auto",
        forecast_days: String(7),
    });

    try {
        // Buscando o clima disponível
        const response = await axios.get(`https://api.open-meteo.com/v1/forecast?${parametros}`);
        tempo.value = response.data;
    }
    catch (error: any) {
        // Exibindo a mensagem de erro e parando o loading
        erro.value = error.message;
        loading.value = false;
    }
}