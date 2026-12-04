import axios from 'axios';
import { ref } from 'vue';
import { daily, hourly, current } from '@/Utils/Parametros';
import type { ClimaLocal } from '@/Models/Clima.model';
import { mapearClima } from '@/Utils/MapearClima';

const tempo = ref<ClimaLocal | null>(null);
const loading = ref(false);
const erro = ref<string | null>(null);

// Função assíncrona que realiza a chamada do clima
export function useClima() {
    async function getClima(lat: number, lon: number) {
        loading.value = true;
        erro.value = null;
        tempo.value = null;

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
            tempo.value = mapearClima(response.data);
        }

        catch (error: any) {
            // Exibindo a mensagem de erro e parando o loading
            erro.value = error.response?.data?.reason ?? error.message;
        }

        finally {
            loading.value = false;
        }
    }

    return { 
        tempo, 
        loading, 
        erro,
        getClima 
    };
}