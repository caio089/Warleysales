import { calendarMarks, marksInMonth, MONTH_TITLE, PLAN_YEAR } from "@/modules/calendar/plan-calendar";

/** Solicitação já autorizada para o ator, no formato que o calendário do plano entende. */
export interface LicitacaoMonthSource {
  id: string;
  councilId: string;
  title: string;
  estimatedValue?: number | null;
  /** Valor do contrato, quando a licitação já foi formalizada. */
  contractedValue?: number | null;
  /** Responsável do processo. Sem pessoa atribuída, o nome do órgão. */
  ownerName?: string | null;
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
  owner: string;
  estimatedValue: number | null;
  contractedValue: number | null;
}

const money = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value).replace(/\u00a0/g, " ");

/** Contrato fechado entra como valor de saída. Sem contrato, fica o estimado do plano. */
export function licitacaoValueLabel(estimated: number | null, contracted: number | null): string {
  if (contracted != null) return money(contracted);
  if (estimated != null) return `${money(estimated)} (estimado)`;
  return "A estimar";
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
 * O calendário do PCA está em PLAN_YEAR. Janeiro escolhido em 2026 é janeiro de 2027,
 * o mesmo mês que aparece na agenda.
 */
export function calendarPlanMonth(monthKey: string): string {
  const year = Number(monthKey.slice(0, 4));
  return year < PLAN_YEAR ? `${PLAN_YEAR}-${monthKey.slice(5, 7)}` : monthKey;
}

/** Solicitações cuja conclusão prevista cai no mês do calendário. */
export function planCoverage(
  sources: readonly LicitacaoMonthSource[],
  monthKey: string,
  spreadFirstDaysCouncilIds: readonly string[],
): { inMonth: Set<string>; withPlan: Set<string> } {
  const month = calendarPlanMonth(monthKey);
  const marks = calendarMarks(sources, PLAN_YEAR, { spreadFirstDaysCouncilIds });
  const year = Number(month.slice(0, 4));
  const monthIndex = Number(month.slice(5, 7)) - 1;
  const conclusions = marks.filter((mark) => mark.kind === "concluir");
  return {
    inMonth: new Set(conclusions.filter((mark) => mark.year === year && mark.month === monthIndex).map((mark) => mark.requestId)),
    withPlan: new Set(conclusions.map((mark) => mark.requestId)),
  };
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
  const planned = calendarPlanMonth(monthKey);
  const year = Number(planned.slice(0, 4));
  const month = Number(planned.slice(5, 7)) - 1;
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
        owner: source?.ownerName?.trim() || "Não atribuído",
        estimatedValue: source?.estimatedValue ?? null,
        contractedValue: source?.contractedValue ?? null,
      };
    })
    .sort((left, right) => (left.day ?? "9999").localeCompare(right.day ?? "9999") || left.title.localeCompare(right.title, "pt-BR"));
}
