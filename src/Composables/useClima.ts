import axios from 'axios';
import { ref } from 'vue';
import { daily, hourly, current } from '@/Utils/Parametros';
import type { ClimaLocal } from '@/Models/Clima.model';
import { mapearClima } from '@/Utils/MapearClima';

// Buscando o token do mapbox
const token = import.meta.env.VITE_MAPBOX_TOKEN;

const tempo = ref<ClimaLocal | null>(null);
const nomeLocal = ref<string | null>(null);
const loading = ref(false);
const erro = ref<string | null>(null);

// Controlando o modal de dados do clima e o pin
const painelClimaAberto = ref<boolean>(true);

// Função que busca o nome do local a partir das coordenadas
async function getNomeLocal(lat: number, lon: number): Promise<string | null> {
    try {
        const response = await axios.get("https://api.mapbox.com/search/geocode/v6/reverse", {
            params: {
                longitude: lon,
                latitude: lat,
                language: "pt",
                access_token: token,
            },
        });

        // Buscando o primeiro resultado ao clicar
        const feature = response.data.features?.[0];
        
        if (!feature) {
            return null;
        }

        const { feature_type, name, context } = feature.properties;

        const nivel = { ...context, [feature_type]: { name } };

        // Montando a exibição do nome e removendo os que não existem
        const exibirLocal = [
            nivel.neighoborhood?.name,
            nivel.locality?.name,
            nivel.place?.name,
        ].filter(Boolean);

        // Definindo os estados pela sigla
        const estado = nivel.region?.region_code ?? nivel.region?.name;

        // Juntando tudo em um só texto
        const local = exibirLocal.join(", ");
        const resultado = estado ? `${local} - ${estado}` : local;

        // Caso não ache nenhum nome, retorna null
        return resultado || null;
    }
    catch (error) {
        console.error("Erro ao buscar local: ", error);

        return null;
    }
}

// Função assíncrona que realiza a chamada do clima
export function useClima() {
    async function getClima(lat: number, lon: number) {
        loading.value = true;
        painelClimaAberto.value = true;
        erro.value = null;
        tempo.value = null;
        nomeLocal.value = null;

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
            // Buscando o clima disponível, juntamente com o nome do lugar, ao mesmo tempo
            const [respostaClima, nome] = await Promise.all([
                axios.get(`https://api.open-meteo.com/v1/forecast?${parametros}`),
                getNomeLocal(lat, lon),
            ]);

            // Exibindo o clima e o nome do lugar
            tempo.value = mapearClima(respostaClima.data);
            nomeLocal.value = nome;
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
        nomeLocal,
        loading,
        erro,
        painelClimaAberto,
        getClima,
    };
}