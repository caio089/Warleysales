import { calendarMarks, marksInMonth, MONTH_TITLE, PLAN_YEAR } from "@/modules/calendar/plan-calendar";

/** Solicitação já autorizada para o ator, no formato que o calendário do plano entende. */
export interface LicitacaoMonthSource {
  id: string;
  councilId: string;
  title: string;
  estimatedValue?: number | null;
  processId?: string | null;
  notes: readonly (string | null | undefined)[];
}

export interface LicitacaoDoMes {
  title: string;
  councilId: string;
  council: string;
  day: string | null;
  dayLabel: string;
  priority: string;
  planned: string;
  origin: string;
  process: string;
}

const exactPlanDate = /^(\d{2})\/(\d{2})\/(\d{4})$/;

/** Dia confirmado só quando o plano gravou a data cheia. O dia 1º de um mês solto é provisório. */
function dayLabel(day: string | null, planned: string): string {
  if (!day) return "Sem dia fechado";
  const [year, month, date] = day.split("-");
  const formatted = `${date}/${month}/${year}`;
  const exact = planned.match(exactPlanDate);
  // O dia 1º gravado na importação representa o mês, não uma data de sessão.
  const confirmed = exact?.[1] === date && exact[1] !== "01" && exact[2] === month && exact[3] === year;
  return confirmed ? formatted : `${formatted} (provisório)`;
}

export function monthLabel(monthKey: string): string {
  const index = Number(monthKey.slice(5, 7)) - 1;
  return `${MONTH_TITLE[index] ?? monthKey} de ${monthKey.slice(0, 4)}`;
}

/**
 * Licitações previstas para concluir naquele mês.
 * As marcas saem da lista inteira antes do recorte do mês: no CREF15 o dia
 * de cada demanda depende das outras demandas do mesmo mês.
 */
export function licitacoesNoMes(
  sources: readonly LicitacaoMonthSource[],
  councilLabel: Readonly<Record<string, string>>,
  processNumber: Readonly<Record<string, string>>,
  monthKey: string,
  spreadFirstDaysCouncilIds: readonly string[],
): LicitacaoDoMes[] {
  const year = Number(monthKey.slice(0, 4));
  const month = Number(monthKey.slice(5, 7)) - 1;
  const marks = calendarMarks(sources, PLAN_YEAR, { spreadFirstDaysCouncilIds });
  return marksInMonth(marks, year, month)
    .filter((mark) => mark.kind === "concluir")
    .map((mark) => {
      const source = sources.find((item) => item.id === mark.requestId);
      const processId = source?.processId ?? null;
      return {
        title: mark.title,
        councilId: mark.councilId,
        council: councilLabel[mark.councilId] ?? "Órgão",
        day: mark.day,
        dayLabel: dayLabel(mark.day, mark.detail),
        priority: mark.priority || "Não informada",
        planned: mark.detail || "Não informado",
        origin: mark.origin || "Não informada",
        process: processId ? processNumber[processId] ?? "Sem número" : "Ainda sem processo",
      };
    })
    .sort((left, right) => (left.day ?? "9999").localeCompare(right.day ?? "9999") || left.title.localeCompare(right.title, "pt-BR"));
}
