import type { DadosClimaDiaCompleto, DadosClimaHoraCompleto, DadosClimaMomento, ClimaLocal } from "@/Models/Clima.model";

type Bloco = Record<string, any>;

// Resposta esperada pela OpenMeteo
interface RespostaOpenMeteo {
    latitude: number,
    longitude: number,
    timezone: string,
    current: Bloco,
    hourly: Bloco,
    daily: Bloco,
}

export function mapearClima(response: RespostaOpenMeteo): ClimaLocal {
    const c = response.current;
    const h = response.hourly;
    const d = response.daily;

    // Renomeando os campos do objeto Momento (current)
    const momento: DadosClimaMomento = {
        temperatura: c.temperature_2m,
        sensacaoTermica: c.apparent_temperature,
        umidade: c.relative_humidity_2m,
        velocidadeVento: c.wind_speed_10m,
        codigoClima: c.weather_code,
        precipitacao: c.precipitation,
        ehDia: c.is_day === 1,
        rajadasVento: c.wind_gusts_10m,
        coberturaNuvens: c.cloud_cover,
        pressaoMar: c.pressure_msl,
    }

    // Percorendo o array de horários para montar um objeto por hora
    const horas: DadosClimaHoraCompleto[] = h.time.map((horario: string, i: number) => ({
        horario,
        temperatura: h.temperature_2m[i],
        sensacaoTermica: h.apparent_temperature[i],
        codigoClima: h.weather_code[i],
        chanceChuva: h.precipitation_probability[i] ?? null,
        precipitacao: h.precipitation[i],
        velocidadeVento: h.wind_speed_10m[i],
        umidade: h.relative_humidity_2m[i],
        rajadasVento: h.wind_gusts_10m[i],
        coberturaNuvens: h.cloud_cover[i],
        visibilidade: h.visibility[i],
        pressaoMar: h.pressure_msl[i],
        pontoOrvalho: h.dew_point_2m[i],
    }));

    // Percorrendo o array de dias para montar um objeto por dia
    const dias: DadosClimaDiaCompleto[] = d.time.map((data: string, i: number) => ({
        data,
        temperaturaMinima: d.temperature_2m_min[i],
        temperaturaMaxima: d.temperature_2m_max[i],
        codigoClima: d.weather_code[i],
        nascerSol: d.sunrise[i],
        porSol: d.sunset[i],
        duracaoDia: d.daylight_duration[i],
        chanceMaximaChuva: d.precipitation_probability_max[i] ?? null,
        totalChuva: d.precipitation_sum[i],
        indiceUV: d.uv_index_max[i],
        velocidadeVento: d.wind_speed_10m_max[i],
        rajadasVento: d.wind_gusts_10m_max[i],
        precipitacaoHoras: d.precipitation_hours[i],
        duracaoLuzSolar: d.sunshine_duration[i],
        faseLua: d.moon_phase[i],
        nascerLua: d.moonrise[i] ?? null,
        porLua: d.moonset[i] ?? null,
    }));

    // Juntando tudo no objeto final
    return {
        latitude: response.latitude,
        longitude: response.longitude,
        fusoHorario: response.timezone,
        momento,
        horas,
        dias,
    }
}