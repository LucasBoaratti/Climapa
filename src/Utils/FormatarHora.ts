// Função para formatar a hora no formato HH:MM
export function formatarHora(horario?: string | null) {
    // Verificando se o horário foi informado
    if (!horario) {
        return {
            horaCompleta: "--:--",
        };
    }

    // Separando o horário caso venha no formato ISO (ex: "2025-05-18T14:00")
    const parteHorario = horario.includes("T") ? horario.split("T")[1] ?? "" : horario;

    // Separando as horas e os minutos em números
    const [hora, minuto] = parteHorario.split(":").map(Number);

    // Verificando se as horas e minutos são válidos
    if (hora === undefined || minuto === undefined) {
        return {
            horaCompleta: "--:--",
        };
    }

    // Formatando horas e minutos com dois dígitos cada (HH:MM)
    const horaFormatada = String(hora).padStart(2, "0");
    const minutoFormatado = String(minuto).padStart(2, "0");

    const horaCompleta = `${horaFormatada}:${minutoFormatado}`;

    return { 
        horaCompleta,
    }
}