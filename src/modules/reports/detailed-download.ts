import { toFortalezaDate } from "@/shared/lib/time";
import type { DetailedKind } from "./detailed";
import { calendarPlanMonth } from "./licitacoes-month";

export type ReportMonthMode = "required" | "optional" | "none";

export interface DetailedReportCardItem {
  kind: DetailedKind;
  title: string;
  description: string;
  monthMode: ReportMonthMode;
  requiresCollaborator?: boolean;
}

export interface DetailedDownloadParams {
  kind: DetailedKind;
  councilId?: string;
  month?: string;
  /** Usado nos relatórios com mês opcional (`processos` e `colaborador`). */
  useMonth?: boolean;
  actorId?: string;
}

const MONTH_KEY_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

/** Catálogo ordenado dos relatórios disponíveis para download direto em PDF. */
export const DETAILED_REPORT_CARDS: readonly DetailedReportCardItem[] = [
  {
    kind: "licitacoes",
    title: "Licitações do mês",
    description: "Licitações previstas no plano para o mês escolhido, com dono, valor, prazos e prioridades.",
    monthMode: "required",
  },
  {
    kind: "processos",
    title: "Processos",
    description: "Processos do mês escolhido, pela data prevista no calendário. Sem o filtro, lista todo o período.",
    monthMode: "optional",
  },
  {
    kind: "contratos",
    title: "Contratos",
    description: "Contratos vigentes, próximos do vencimento e encerrados, com valores e prazos.",
    monthMode: "none",
  },
  {
    kind: "atas",
    title: "Atas",
    description: "Atas de registro de preços com vigência, quantidades contratadas e saldos.",
    monthMode: "none",
  },
  {
    kind: "estoque",
    title: "Estoque",
    description: "Movimentações de entrada e saída de materiais e saldo físico atual.",
    monthMode: "none",
  },
  {
    kind: "estagiarios",
    title: "Estagiários",
    description: "Consolidado mensal de atividades, tarefas e entregas dos estagiários.",
    monthMode: "required",
  },
  {
    kind: "colaborador",
    title: "Colaborador",
    description: "Relatório individual de atividades, processos, solicitações e tarefas concluídas.",
    monthMode: "optional",
    requiresCollaborator: true,
  },
];

const CARD_BY_KIND: Readonly<Record<DetailedKind, DetailedReportCardItem>> = Object.fromEntries(
  DETAILED_REPORT_CARDS.map((card) => [card.kind, card]),
) as Readonly<Record<DetailedKind, DetailedReportCardItem>>;

export function isValidMonthKey(value: string | undefined): value is string {
  return Boolean(value && MONTH_KEY_PATTERN.test(value));
}

/** Mês atual (AAAA-MM) no fuso oficial do sistema (America/Fortaleza). */
export function currentFortalezaMonth(now: Date = new Date()): string {
  return toFortalezaDate(now).slice(0, 7);
}

/** Formata `AAAA-MM` para exibição amigável (ex.: `2026-12` -> `Dezembro/2026`). */
export function formatMonthKey(monthKey: string): string {
  if (!isValidMonthKey(monthKey)) return "";
  const year = monthKey.slice(0, 4);
  const monthIndex = Number(monthKey.slice(5, 7)) - 1;
  return `${MONTH_NAMES[monthIndex] ?? monthKey}/${year}`;
}

/**
 * Monta a URL direta de download em PDF (`/api/reports/detailed?...`).
 * Retorna `null` quando algum campo obrigatório do relatório ainda não foi preenchido.
 */
export function buildDetailedReportUrl(params: DetailedDownloadParams): string | null {
  const card = CARD_BY_KIND[params.kind];
  if (!card) return null;

  const validMonth = isValidMonthKey(params.month) ? params.month : undefined;
  const councilId = params.councilId?.trim() || undefined;
  const actorId = params.actorId?.trim() || undefined;

  if (card.monthMode === "required" && !validMonth) return null;
  if (card.requiresCollaborator && !actorId) return null;

  const query = new URLSearchParams();
  query.set("kind", card.kind);

  if (councilId) query.set("councilId", councilId);

  if (validMonth && (card.monthMode === "required" || (card.monthMode === "optional" && params.useMonth))) {
    const followsCalendar = card.kind === "licitacoes" || card.kind === "processos";
    query.set("month", followsCalendar ? calendarPlanMonth(validMonth) : validMonth);
  }

  if (card.requiresCollaborator && actorId) {
    query.set("actorId", actorId);
  }

  return `/api/reports/detailed?${query.toString()}`;
}
