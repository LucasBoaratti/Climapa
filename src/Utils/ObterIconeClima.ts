// Interface contendo o que o objeto devolve
interface IconeClima {
    icone: string,
    descricao: string,
};

// Função que pega o ícone do clima em um switch case
export function obterIconeClima(codigo: number, ehDia: boolean = true): IconeClima {
    // Verificando qual código veio na resposta do clima
    switch (codigo) {
        case 0:
            return {
                icone: ehDia ? "☀️" : "🌙",
                descricao: "Céu Limpo",
            }
        case 1:
            return {
                icone: ehDia ? "🌤️" : "🌙",
                descricao: "Predominantemente limpo",
            }
        case 2:
            return {
                icone: ehDia ? "⛅" : "☁️",
                descricao: "Parcialmente nublado",
            }
        case 3:
            return {
                icone: "☁️",
                descricao: "Encoberto",
            }
        case 45:
        case 48: 
            return {
                icone: "🌫️",
                descricao: "Nevoeiro com geada",
            }
        case 51:
        case 53:
        case 55:
            return {
                icone: "🌦️",
                descricao: "Garoa",
            }
        case 56:
        case 57:
            return {
                icone: "🌧️",
                descricao: "Garoa congelante",
            }
        case 61:
            return {
                icone: "🌧️",
                descricao: "Chuva fraca",
            }
        case 63:
            return {
                icone: "🌧️",
                descricao: "Chuva moderada",
            }
        case 65:
            return {
                icone: "🌧️",
                descricao: "Chuva forte",
            }
        case 66:
        case 67:
            return {
                icone: "🌧️",
                descricao: "Chuva congelante",
            }
        case 71:
        case 73:
        case 75:
            return {
                icone: "🌨️",
                descricao: "Neve",
            }
        case 77:
            return {
                icone: "🌨️",
                descricao: "Grãos de neve",
            }
        case 80:
        case 81:
        case 82:
            return {
                icone: ehDia ? "🌦️" : "🌧️",
                descricao: "Pancadas de chuva",
            }
        case 85:
        case 86:
            return {
                icone: "🌨️",
                descricao: "Pancadas de neve",
            }
        case 95: 
            return {
                icone: "⛈️",
                descricao: "Trovoada",   
            }
        case 96:
        case 99:
            return {
                icone: "⛈️",
                descricao: "Trovoada com granizo",
            }
        default:
            return {
                icone: "❌",
                descricao: "Ícone não disponível.",
            }
    }
}