// Clima por hora (geral)
export interface DadosClimaHora {
    horario: string;
    temperatura: number;
    sensacaoTermica: number;
    codigoClima: number;
    chanceChuva: number | null;
    precipitacao: number;
    velocidadeVento: number;
    umidade: number;
}

// Clima por hora (detalhado)
export interface DadosClimaHoraDetalhado {
    rajadasVento: number;
    coberturaNuvens: number;
    visibilidade: number;
    pressaoMar: number;
    pontoOrvalho: number;
}

// Clima por dia (geral)
export interface DadosClimaDia {
    data: string;
    temperaturaMinima: number;
    temperaturaMaxima: number;
    codigoClima: number;
    nascerSol: string;
    porSol: string;
    duracaoDia: number;
    chanceMaximaChuva: number | null;
    totalChuva: number;
    indiceUV: number;
    velocidadeVento: number;
}

// Clima por dia (detalhes)
export interface DadosClimaDiaDetalhado {
    rajadasVento: number;
    precipitacaoHoras: number;
    duracaoLuzSolar: number;
    faseLua: number;
    nascerLua: string | null;
    porLua: string | null;
}

// Clima no momento
export interface DadosClimaMomento {
    temperatura: number;
    sensacaoTermica: number;
    umidade: number;
    velocidadeVento: number;
    codigoClima: number;
    precipitacao: number;
    ehDia: boolean;
    rajadasVento: number;
    coberturaNuvens: number;
    pressaoMar: number;
}

// Exportação completa dos dados dos climas geral e detalhado das horas
export type DadosClimaHoraCompleto = DadosClimaHora & DadosClimaHoraDetalhado;

// Exportação completa dos dados dos climas geral e detalhado dos dias
export type DadosClimaDiaCompleto = DadosClimaDia & DadosClimaDiaDetalhado;

// Junção completa de todos os dados
export interface ClimaLocal {
    latitude: number;
    longitude: number;
    fusoHorario: string;
    momento: DadosClimaMomento;
    horas: DadosClimaHoraCompleto[];
    dias: DadosClimaDiaCompleto[];
}