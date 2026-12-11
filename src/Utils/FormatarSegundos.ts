// Função para formatar segundos para horas e minutos
export function formatarSegundos(segundos: string) {
    const totalSegundos = Math.max(0, Math.floor(Number(segundos)));

    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);

    const horasMinutos = `${horas}:${minutos}`;

    return {
        horasMinutos,
    }
}