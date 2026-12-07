"use client";

import { Printer } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { CalendarReport } from "@/modules/calendar/calendar-report";

interface CalendarReportPanelProps {
  report: CalendarReport;
  councilLabel: Record<string, string>;
  scopeLabel: string;
}

/** Relatório do ano: totais por órgão e por mês, com impressão. */
export function CalendarReportPanel({ report, councilLabel, scopeLabel }: CalendarReportPanelProps) {
  const monthsWithData = report.byMonth.filter((month) => month.total > 0);

  return (
    <section id="relatorio" aria-labelledby="relatorio-titulo" className="mt-5 scroll-mt-24 print:mt-0">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h2 id="relatorio-titulo" className="font-heading text-base font-semibold text-primary">
            Relatório {report.year} · {scopeLabel}
          </h2>
          <p className="text-xs text-muted-foreground">
            {report.total} datas do plano: {report.conclude} para concluir e {report.expiry} de vencimento.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className={`${buttonVariants({ variant: "outline", size: "sm" })} shrink-0 print:hidden`}
        >
          <Printer className="size-3.5" aria-hidden />
          Imprimir relatório
        </button>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <article className="surface-card p-4">
          <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Total no ano</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{report.total}</p>
        </article>
        <article className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 dark:border-sky-500/20 dark:bg-sky-500/10">
          <p className="text-[11px] font-semibold tracking-wide text-sky-800 uppercase dark:text-sky-300">Concluir</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-sky-950 dark:text-sky-100">{report.conclude}</p>
        </article>
        <article className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
          <p className="text-[11px] font-semibold tracking-wide text-amber-800 uppercase dark:text-amber-300">Vencimento</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-amber-950 dark:text-amber-100">{report.expiry}</p>
        </article>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="border-b border-border/70 px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Por órgão
              </caption>
              <thead className="bg-secondary/70 text-[11px] tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5 font-semibold whitespace-nowrap">Órgão</th>
                  <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">Concluir</th>
                  <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">Vence</th>
                  <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">Total</th>
                </tr>
              </thead>
              <tbody>
                {report.byCouncil.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-muted-foreground">Nenhuma contratação neste ano.</td>
                  </tr>
                ) : report.byCouncil.map((row) => (
                  <tr key={row.councilId} className="border-t border-border/60">
                    <td className="px-4 py-2.5 font-medium text-foreground">{councilLabel[row.councilId] ?? "Órgão"}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">{row.conclude}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">{row.expiry}</td>
                    <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-foreground">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="border-b border-border/70 px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Por mês
              </caption>
              <thead className="bg-secondary/70 text-[11px] tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5 font-semibold whitespace-nowrap">Mês</th>
                  <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">Concluir</th>
                  <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">Vence</th>
                  <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">Total</th>
                </tr>
              </thead>
              <tbody>
                {monthsWithData.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-muted-foreground">Nenhuma contratação neste ano.</td>
                  </tr>
                ) : monthsWithData.map((row) => (
                  <tr key={row.month} className="border-t border-border/60">
                    <td className="px-4 py-2.5 font-medium text-foreground">{row.label}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">{row.conclude}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">{row.expiry}</td>
                    <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-foreground">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
