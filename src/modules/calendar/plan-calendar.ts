import { planDossier } from "@/app/(app)/solicitacoes/request-facets";

/** Ano das conclusões previstas no PCA quando o plano só informa o mês. */
export const PLAN_YEAR = 2027;

/** Órgãos cujo PCA só fecha o mês: cada um ocupa os primeiros dias do próprio mês, sem dividir a fila com outro. */
export const PLAN_DAY_SPREAD_ACRONYMS = ["CREF15", "CRQ18", "SFAPI"] as const;

export function councilSpreadsPlanDays(acronym: string): boolean {
  const normalized = acronym.trim().toUpperCase();
  return (PLAN_DAY_SPREAD_ACRONYMS as readonly string[]).includes(normalized);
}

const MONTH_TOKEN: Record<string, number> = {
  jan: 0, fev: 1, mar: 2, abr: 3, mai: 4, jun: 5,
  jul: 6, ago: 7, set: 8, out: 9, nov: 10, dez: 11,
};

export type CalendarKind = "concluir" | "vencimento";

export interface CalendarSource {
  id: string;
  councilId: string;
  title: string;
  estimatedValue?: number | null;
  notes: readonly (string | null | undefined)[];
}

export interface CalendarMark {
  href?: string;
  processNumber?: string;
  id: string;
  requestId: string;
  councilId: string;
  title: string;
  kind: CalendarKind;
  /** Dia fechado, AAAA-MM-DD. Ausente quando o plano só fecha o mês. */
  day: string | null;
  year: number;
  month: number;
  detail: string;
  priority: string;
  origin: string;
}

function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/** Tira acento e o ordinal (2º, 1ª) para comparar mês, semestre e trimestre. */
function normalizePlanLabel(value: string): string {
  return stripAccents(value).replace(/[ºª°]/g, "").replace(/\./g, "").trim();
}

/** Meses (0–11) em que o plano manda concluir a contratação. */
export function plannedMonthIndexes(label: string): number[] {
  const text = normalizePlanLabel(label);
  if (!text || text === "nao informado" || text === "a definir" || text === "—" || /ao longo/.test(text)) return [];
  if (/1\s*sem/.test(text)) return [0, 1, 2, 3, 4, 5];
  if (/2\s*sem/.test(text)) return [6, 7, 8, 9, 10, 11];
  if (/1\s*trim/.test(text)) return [0, 1, 2];
  if (/2\s*trim/.test(text)) return [3, 4, 5];
  if (/3\s*trim/.test(text)) return [6, 7, 8];
  if (/4\s*trim/.test(text)) return [9, 10, 11];
  if (/\bsemestral\b/.test(text)) return [4, 10];

  const tokens = [...text.matchAll(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b/g)].map((match) => MONTH_TOKEN[match[1]!]);
  if (tokens.length === 0) return [];
  const joinedByRange = /\ba\b|-/.test(text) && tokens.length === 2;
  if (!joinedByRange) return [...new Set(tokens)];

  const [start, end] = tokens as [number, number];
  const span: number[] = [];
  let cursor = start;
  for (let step = 0; step < 12; step += 1) {
    span.push(cursor);
    if (cursor === end) break;
    cursor = (cursor + 1) % 12;
  }
  return span;
}

const MONTH_FROM_LABEL: Record<string, number> = {
  janeiro: 0, fevereiro: 1, março: 2, marco: 2, abril: 3, maio: 4, junho: 5,
  julho: 6, agosto: 7, setembro: 8, outubro: 9, novembro: 10, dezembro: 11,
};

function monthFromLabel(label: string | null): { year: number; month: number } | null {
  if (!label) return null;
  const match = stripAccents(label).match(/\b(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+de\s+(\d{4})\b/);
  if (!match) return null;
  return { year: Number(match[2]), month: MONTH_FROM_LABEL[match[1]!] ?? 0 };
}

function exactCalendarDate(day: string | null): Date | null {
  if (!day) return null;
  const date = new Date(`${day}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().startsWith(`${day}T`) ? date : null;
}

export interface CalendarMarksOptions {
  /**
   * Órgãos em que a licitação sem dia próprio entra nos primeiros dias do mês.
   * Várias demandas do mesmo mês ocupam o dia 1, o dia 2 e assim por diante.
   */
  spreadFirstDaysCouncilIds?: readonly string[];
}

interface SpreadConclusion {
  source: CalendarSource;
  item: number;
  year: number;
  /** Meses da licitação. Null quando o plano só diz que ocorre ao longo do ano. */
  months: number[] | null;
  detail: string;
  priority: string;
  origin: string;
  fixedDay: string | null;
}

function dayStamp(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

/** Um item sem mês cai no começo do ano; vários se espalham até dezembro. */
function spacedMonths(count: number): number[] {
  if (count <= 1) return count === 1 ? [0] : [];
  return Array.from({ length: count }, (_, index) => Math.round((index * 11) / (count - 1)));
}

/**
 * O dia 1º gravado na importação só representa o mês. Data com outro dia permanece.
 * Faixa (trimestre, semestre) reparte as demandas entre os meses da faixa.
 */
function spreadTarget(plannedMonth: string, planYear: number): Pick<SpreadConclusion, "year" | "months" | "fixedDay"> {
  const exact = plannedMonth.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (exact) {
    const day = Number(exact[1]);
    const month = Number(exact[2]) - 1;
    const year = Number(exact[3]);
    if (month >= 0 && month <= 11 && day !== 1 && exactCalendarDate(`${exact[3]}-${exact[2]}-${exact[1]}`)) {
      return { year, months: [month], fixedDay: `${exact[3]}-${exact[2]}-${exact[1]}` };
    }
    if (month >= 0 && month <= 11) return { year, months: [month], fixedDay: null };
  }
  const months = plannedMonthIndexes(plannedMonth);
  return months.length > 0
    ? { year: planYear, months, fixedDay: null }
    : { year: planYear, months: null, fixedDay: null };
}

function conclusionMark(item: SpreadConclusion, year: number, month: number, day: string): CalendarMark {
  return {
    id: `${item.source.id}:concluir:${year}-${month}`,
    requestId: item.source.id,
    councilId: item.source.councilId,
    title: item.source.title,
    kind: "concluir",
    day,
    year,
    month,
    detail: item.detail,
    priority: item.priority,
    origin: item.origin,
  };
}

/** Distribui conclusões sem dia nos primeiros dias do mês da licitação. */
function placeSpreadConclusions(items: readonly SpreadConclusion[]): CalendarMark[] {
  const marks: CalendarMark[] = [];
  const monthOf = new Map<SpreadConclusion, number>();
  const ranges = new Map<string, SpreadConclusion[]>();
  const acrossYear = new Map<string, SpreadConclusion[]>();

  for (const item of items) {
    if (item.fixedDay && item.months?.length === 1) {
      marks.push(conclusionMark(item, item.year, item.months[0]!, item.fixedDay));
      continue;
    }
    const councilId = item.source.councilId;
    if (!item.months) {
      const pending = acrossYear.get(councilId) ?? [];
      pending.push(item);
      acrossYear.set(councilId, pending);
      continue;
    }
    const key = `${councilId}|${item.year}|${item.months.join(",")}`;
    const group = ranges.get(key) ?? [];
    group.push(item);
    ranges.set(key, group);
  }

  for (const group of ranges.values()) {
    group.sort((left, right) => left.item - right.item);
    group.forEach((item, index) => monthOf.set(item, item.months![index % item.months!.length]!));
  }
  for (const pending of acrossYear.values()) {
    pending.sort((left, right) => left.item - right.item);
    spacedMonths(pending.length).forEach((month, index) => monthOf.set(pending[index]!, month));
  }

  const buckets = new Map<string, SpreadConclusion[]>();
  for (const item of items) {
    if (item.fixedDay) continue;
    const month = monthOf.get(item);
    if (month == null) continue;
    const key = `${item.source.councilId}|${item.year}|${month}`;
    const bucket = buckets.get(key) ?? [];
    bucket.push(item);
    buckets.set(key, bucket);
  }
  for (const [key, bucket] of buckets) {
    const [, yearText, monthText] = key.split("|");
    const year = Number(yearText);
    const month = Number(monthText);
    const lastDay = daysInMonth(year, month);
    bucket.sort((left, right) => left.item - right.item);
    bucket.forEach((item, index) => {
      marks.push(conclusionMark(item, year, month, dayStamp(year, month, Math.min(index + 1, lastDay))));
    });
  }
  return marks;
}

/** Uma marca por data que o plano realmente informa. Sem mês, a contratação fica fora do calendário. */
export function calendarMarks(
  sources: readonly CalendarSource[],
  planYear = PLAN_YEAR,
  options?: CalendarMarksOptions,
): CalendarMark[] {
  const spreadIds = new Set(options?.spreadFirstDaysCouncilIds ?? []);
  const marks: CalendarMark[] = [];
  const spreadQueue: SpreadConclusion[] = [];
  for (const source of sources) {
    const dossier = planDossier(source.notes, source.estimatedValue, source.title);
    if (!dossier.itemNumber) continue;

    if (spreadIds.has(source.councilId)) {
      const target = spreadTarget(dossier.plannedMonth, planYear);
      spreadQueue.push({
        source,
        item: Number(dossier.itemNumber),
        year: target.year,
        months: target.months,
        detail: dossier.plannedMonth,
        priority: dossier.priority,
        origin: dossier.origin,
        fixedDay: target.fixedDay,
      });
    } else {
      const exact = dossier.plannedMonth.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      const plannedDay = exact ? `${exact[3]}-${exact[2]}-${exact[1]}` : null;
      const date = exactCalendarDate(plannedDay);
      const year = date?.getUTCFullYear() ?? planYear;
      const months = date ? [date.getUTCMonth()] : plannedMonthIndexes(dossier.plannedMonth);
      for (const month of months) {
        // Quando o PCA informa somente um mês, o dia 1º funciona como data provisória.
        // O reagendamento posterior preserva essa ocorrência na trilha do calendário.
        const provisionalDay = !date && months.length === 1
          ? `${year}-${String(month + 1).padStart(2, "0")}-01`
          : null;
        marks.push({
          id: `${source.id}:concluir:${year}-${month}`,
          requestId: source.id,
          councilId: source.councilId,
          title: source.title,
          kind: "concluir",
          day: date ? plannedDay : provisionalDay,
          year,
          month,
          detail: dossier.plannedMonth,
          priority: dossier.priority,
          origin: dossier.origin,
        });
      }
    }

    if (dossier.expiry?.day) {
      const [year, month] = dossier.expiry.day.split("-").map(Number);
      if (year && month && exactCalendarDate(dossier.expiry.day)) {
        marks.push({
          id: `${source.id}:vencimento:${dossier.expiry.day}`,
          requestId: source.id,
          councilId: source.councilId,
          title: source.title,
          kind: "vencimento",
          day: dossier.expiry.day,
          year,
          month: month - 1,
          detail: dossier.expiry.raw,
          priority: dossier.priority,
          origin: dossier.origin,
        });
      }
    } else {
      const monthOnly = monthFromLabel(dossier.expiry?.monthLabel ?? null);
      const expiryMonths = monthOnly ? [monthOnly.month] : plannedMonthIndexes(dossier.expiry?.raw ?? "");
      const expiryYear = monthOnly?.year ?? planYear;
      for (const month of expiryMonths) {
        marks.push({
          id: `${source.id}:vencimento:${expiryYear}-${month}`,
          requestId: source.id,
          councilId: source.councilId,
          title: source.title,
          kind: "vencimento",
          day: null,
          year: expiryYear,
          month,
          detail: dossier.expiry?.raw ?? "",
          priority: dossier.priority,
          origin: dossier.origin,
        });
      }
    }
  }
  marks.push(...placeSpreadConclusions(spreadQueue));
  return marks;
}

export function marksInMonth(marks: readonly CalendarMark[], year: number, month: number): CalendarMark[] {
  return marks.filter((mark) => mark.year === year && mark.month === month);
}

/** Quantidade de contratações em cada mês (0–11) de um ano. */
export function countsByMonth(marks: readonly CalendarMark[], year: number): number[] {
  const requests = Array.from({ length: 12 }, () => new Set<string>());
  for (const mark of marks) {
    if (mark.year === year) requests[mark.month]?.add(mark.requestId);
  }
  return requests.map((ids) => ids.size);
}

/** Null é dia de outro mês. A semana começa na segunda por padrão. */
export function monthWeeks(year: number, month: number, firstWeekday: 0 | 1 = 1): (number | null)[][] {
  const startWeekday = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 7 - firstWeekday) % 7;
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: (number | null)[] = Array.from({ length: startWeekday }, () => null);
  for (let day = 1; day <= days; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
  return weeks;
}

/**
 * Órgão do calendário.
 * Um único órgão permitido trava a tela nele, mesmo se a URL pedir outro.
 * Vários órgãos só aceitam um id da lista; o resto mostra todos os que o usuário pode ver.
 */
export function resolveCalendarCouncil(allowedIds: readonly string[], requested: string | undefined): string | null {
  if (allowedIds.length === 1) return allowedIds[0] ?? null;
  if (requested && allowedIds.includes(requested)) return requested;
  return null;
}

export function parseCalendarMonth(raw: string | undefined, fallback: { year: number; month: number }): { year: number; month: number } {
  const match = raw?.match(/^(\d{4})-(\d{2})$/);
  if (!match) return fallback;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  if (month < 0 || month > 11) return fallback;
  return { year, month };
}

export const MONTH_TITLE = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
] as const;
