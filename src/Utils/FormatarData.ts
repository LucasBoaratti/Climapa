// Função para formatar a data
export function formatarData(data: string) {
    // Separando o texto manualmente para manipular datas
    const [ano, mes, dia] = data.split("-").map(Number);

    // Criando a data em UTC
    const dataUtc = new Date(Date.UTC(ano, mes - 1, dia));

    // Criando o dia da semana e reduzindo o tamanho da data
    const diaSemana = dataUtc.toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" });
    const dataCurta = dataUtc.toLocaleDateString("pt-BR", { timeZone: "UTC" });

    return {
        diaSemana,
        dataCurta,
        diaCompleto: `${diaSemana} - ${dataCurta}`,
    }
}