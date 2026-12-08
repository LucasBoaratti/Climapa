// Função para formatar a data
export function formatarData(data: string) {
    // Separando o texto manualmente para manipular datas
    const [ano, mes, dia] = data.split("-").map(Number);

    // Verificando se a data está correta
    if (ano === undefined || mes === undefined || dia === undefined) {
        return {
            diaSemana: "-",
            dataCurta: "-",
            diaCompleto: "-",
        }
    }

    // Criando a data em UTC
    const dataUTC = new Date(Date.UTC(ano, mes - 1, dia));

    // Criando o dia da semana e reduzindo o tamanho da data
    const diaSemana = dataUTC.toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" }).replace(".", "");
    const dataCurta = dataUTC.toLocaleDateString("pt-BR", { timeZone: "UTC" });

    return {
        diaSemana,
        dataCurta,
        diaCompleto: `${diaSemana} - ${dataCurta}`,
    }
}