"use client";

import { useState } from "react";
import {
  Building2,
  Calendar,
  CalendarClock,
  Download,
  FileCheck2,
  FolderKanban,
  GraduationCap,
  Package,
  ScrollText,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { DetailedKind } from "@/modules/reports/detailed";
import {
  buildDetailedReportUrl,
  DETAILED_REPORT_CARDS,
  formatMonthKey,
  isValidMonthKey,
  type DetailedReportCardItem,
} from "@/modules/reports/detailed-download";
import { calendarPlanMonth } from "@/modules/reports/licitacoes-month";
import { SelectControl } from "@/shared/ui/form-field";

export interface ReportCouncilOption {
  id: string;
  acronym: string;
  name: string;
}

export interface ReportCollaboratorOption {
  id: string;
  fullName: string;
}

interface ReportDownloadGridProps {
  councils: readonly ReportCouncilOption[];
  collaborators: readonly ReportCollaboratorOption[];
  defaultMonth: string;
  initialCouncilId?: string;
  initialMonth?: string;
}

const REPORT_ICONS: Readonly<Record<DetailedKind, LucideIcon>> = {
  licitacoes: CalendarClock,
  processos: FolderKanban,
  contratos: FileCheck2,
  atas: ScrollText,
  estoque: Package,
  estagiarios: GraduationCap,
  colaborador: UserCheck,
};

function scopeBadgeForCard(
  card: DetailedReportCardItem,
  monthLabel: string,
  useOptionalMonth: boolean,
): string {
  if (card.monthMode === "required") return monthLabel || "Escolha um mês";
  if (card.monthMode === "optional") return useOptionalMonth && monthLabel ? monthLabel : "Todo o período";
  return "Posição geral";
}

export function ReportDownloadGrid({
  councils,
  collaborators,
  defaultMonth,
  initialCouncilId,
  initialMonth,
}: ReportDownloadGridProps) {
  const singleCouncil = councils.length === 1 ? councils[0] : undefined;
  const [selectedCouncilId, setSelectedCouncilId] = useState<string>(
    singleCouncil ? singleCouncil.id : initialCouncilId ?? "",
  );
  const [month, setMonth] = useState<string>(
    isValidMonthKey(initialMonth) ? initialMonth : defaultMonth,
  );
  const [selectedCollaboratorId, setSelectedCollaboratorId] = useState<string>("");
  const [useMonthByKind, setUseMonthByKind] = useState<Partial<Record<DetailedKind, boolean>>>({
    processos: true,
    colaborador: false,
  });

  const activeCouncilId = singleCouncil ? singleCouncil.id : selectedCouncilId;
  const validMonth = isValidMonthKey(month);
  const monthLabel = validMonth ? formatMonthKey(month) : "";
  const calendarLabel = validMonth ? formatMonthKey(calendarPlanMonth(month)) : "";

  const toggleOptionalMonth = (kind: DetailedKind, checked: boolean) => {
    setUseMonthByKind((prev) => ({ ...prev, [kind]: checked }));
  };

  return (
    <div className="space-y-6">
      <section
        aria-label="Filtros rápidos dos relatórios"
        className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/10 via-card to-card p-5 sm:p-6"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Central de relatórios
            </p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              Clique e baixe em PDF
            </h2>
            <p className="text-sm text-muted-foreground">
              Escolha o órgão ou o mês quando precisar e baixe o PDF pronto direto no botão de cada relatório.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[26rem]">
            {councils.length > 1 ? (
              <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Building2 className="size-3.5 text-primary" aria-hidden />
                  Órgão
                </span>
                <SelectControl
                  aria-label="Órgão"
                  value={activeCouncilId}
                  onChange={(event) => setSelectedCouncilId(event.target.value)}
                >
                  <option value="">Todos os órgãos</option>
                  {councils.map((council) => (
                    <option key={council.id} value={council.id}>
                      {council.acronym} — {council.name}
                    </option>
                  ))}
                </SelectControl>
              </label>
            ) : singleCouncil ? (
              <div className="flex flex-col gap-1.5 text-sm">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Building2 className="size-3.5 text-primary" aria-hidden />
                  Órgão
                </span>
                <div className="flex h-10 items-center rounded-lg border border-border bg-card/80 px-3 text-sm font-medium text-foreground">
                  <span className="truncate">
                    {singleCouncil.acronym} — {singleCouncil.name}
                  </span>
                </div>
              </div>
            ) : null}

            <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Calendar className="size-3.5 text-primary" aria-hidden />
                Mês de referência
              </span>
              <Input
                type="month"
                aria-label="Mês de referência"
                value={month}
                onChange={(event) => setMonth(event.target.value)}
                className="h-10 bg-card"
              />
              <span className="text-xs font-normal text-muted-foreground">
                Licitações e processos usam a data do calendário. Este mês no plano é {calendarLabel || "2027"}.
              </span>
            </label>
          </div>
        </div>
      </section>

      <section aria-label="Relatórios disponíveis para download">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {DETAILED_REPORT_CARDS.map((card) => {
            const Icon = REPORT_ICONS[card.kind];
            const useOptionalMonth = Boolean(useMonthByKind[card.kind]);
            const badgeMonth = card.kind === "licitacoes" || card.kind === "processos" ? calendarLabel : monthLabel;
            const downloadUrl = buildDetailedReportUrl({
              kind: card.kind,
              councilId: activeCouncilId || undefined,
              month: validMonth ? month : undefined,
              useMonth: useOptionalMonth,
              actorId: card.requiresCollaborator ? selectedCollaboratorId : undefined,
            });
            const scopeBadge = scopeBadgeForCard(card, badgeMonth, useOptionalMonth);
            const hasNoCollaborators = Boolean(card.requiresCollaborator && collaborators.length === 0);

            return (
              <article
                key={card.kind}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary/30"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <h3 className="font-heading text-base font-semibold text-foreground">
                        {card.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {scopeBadge}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>

                  {card.requiresCollaborator ? (
                    hasNoCollaborators ? (
                      <p role="status" className="rounded-lg border border-border bg-secondary/50 px-3 py-2 text-xs text-muted-foreground">
                        Nenhum colaborador elegível disponível para emissão individual.
                      </p>
                    ) : (
                      <label className="block text-xs font-medium text-muted-foreground">
                        Colaborador
                        <SelectControl
                          aria-label="Selecionar colaborador"
                          value={selectedCollaboratorId}
                          onChange={(event) => setSelectedCollaboratorId(event.target.value)}
                          className="mt-1.5"
                        >
                          <option value="">Selecione um colaborador</option>
                          {collaborators.map((person) => (
                            <option key={person.id} value={person.id}>
                              {person.fullName}
                            </option>
                          ))}
                        </SelectControl>
                      </label>
                    )
                  ) : null}

                  {card.monthMode === "optional" && validMonth && !hasNoCollaborators ? (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground select-none">
                      <input
                        type="checkbox"
                        checked={useOptionalMonth}
                        onChange={(event) => toggleOptionalMonth(card.kind, event.target.checked)}
                        className="size-4 rounded border-input accent-primary"
                      />
                      <span>Filtrar por {card.kind === "processos" ? calendarLabel : monthLabel}</span>
                    </label>
                  ) : null}

                  {card.monthMode === "required" && !validMonth ? (
                    <p className="text-xs text-destructive">
                      Selecione um mês de referência acima para liberar o download.
                    </p>
                  ) : null}
                </div>

                <div className="pt-1">
                  {downloadUrl ? (
                    <a
                      href={downloadUrl}
                      className={buttonVariants({ className: "w-full gap-2" })}
                    >
                      <Download className="size-4" aria-hidden />
                      Baixar PDF
                    </a>
                  ) : (
                    <Button type="button" disabled className="w-full gap-2">
                      <Download className="size-4" aria-hidden />
                      Baixar PDF
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
