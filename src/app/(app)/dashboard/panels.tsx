import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  Calendar,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Inbox,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { DashboardDeadline } from "@/modules/reports/service";
import { formatDateTimeFortaleza } from "@/shared/lib/time";
import { ProgressBar } from "@/shared/ui/progress-bar";
import { StatusBadge } from "@/shared/ui/status-badge";
import { presentationOf, PROCESS_STATUS, REQUEST_STATUS } from "@/shared/ui/status-presentation";
import { cn } from "@/lib/utils";

export interface DashboardAlertItem {
  id: string;
  title: string;
  body: string;
  unread: boolean;
  at: string;
  href: string;
}

function parseMaterialLabel(raw: string): { sku: string; name: string } {
  if (raw.includes(" — ")) {
    const [part1, ...rest] = raw.split(" — ");
    return { sku: part1.trim(), name: rest.join(" — ").trim() };
  }
  if (raw.includes(" - ")) {
    const [part1, ...rest] = raw.split(" - ");
    return { sku: part1.trim(), name: rest.join(" - ").trim() };
  }
  return { sku: "", name: raw };
}

/** Painel de órgãos que necessitam de reposição / atenção de estoque */
export function ReplenishmentPanel({
  items,
}: {
  items: { companyId: string; company: string; material: string; available: number; minimum: number; level: string }[];
}) {
  return (
    <div className="surface-card flex h-full flex-col justify-between" aria-label="Necessidade de reposição">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400">
              <AlertTriangle className="size-4" aria-hidden />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground">Estoque que precisa de reposição</h2>
              <p className="text-xs text-muted-foreground">{items.length} itens abaixo do mínimo</p>
            </div>
          </div>
          <Link href="/estoque" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
            Ver todos <ChevronRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="flex items-center gap-2 px-5 py-4 text-xs text-muted-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
            <p>Estoque em dia neste recorte.</p>
          </div>
        ) : (
          <div className="max-h-[320px] divide-y divide-border/60 overflow-y-auto px-4 sm:px-5">
            {items.map((item, idx) => {
              const parsed = parseMaterialLabel(item.material);
              const isAttention = item.level === "atencao";
              return (
                <div
                  key={`${item.companyId}-${item.material}-${idx}`}
                  className="-mx-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-3 transition-colors hover:bg-muted/40 sm:-mx-5 sm:flex-nowrap sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                          isAttention
                            ? "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                            : "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300",
                        )}
                      >
                        <span className={cn("size-1.5 rounded-full", isAttention ? "bg-amber-500" : "bg-red-500")} />
                        {item.company}
                      </span>
                      <span className="min-w-0 break-words text-sm font-semibold text-foreground">{parsed.name}</span>
                      {parsed.sku ? (
                        <span className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {parsed.sku}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="shrink-0 text-right tabular-nums">
                    <span
                      className={cn(
                        "block text-xs font-bold whitespace-nowrap",
                        isAttention ? "text-amber-700 dark:text-amber-400" : "text-red-600 dark:text-red-400",
                      )}
                    >
                      {item.available} disp. <span className="font-normal text-muted-foreground">(mín. {item.minimum})</span>
                    </span>
                    <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                      {item.level === "sem_disponibilidade"
                        ? "Sem estoque"
                        : isAttention
                          ? "Atenção"
                          : "Repor urgente"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/** Painel de solicitações recentes aguardando ou em andamento */
export function RecentRequestsPanel({
  items,
  pendingCount = 0,
}: {
  items: { id: string; title: string; company: string; status: string; createdAt: string; itemsCount: number }[];
  pendingCount?: number;
}) {
  return (
    <div className="surface-card flex h-full flex-col justify-between" aria-label="Solicitações operacionais">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <ShoppingCart className="size-4" aria-hidden />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground">Pedidos recentes</h2>
              <p className="text-xs text-muted-foreground">
                {pendingCount > 0 ? `Mostrando ${items.length} de ${pendingCount} pendentes` : `${items.length} recentes registradas`}
              </p>
            </div>
          </div>
          <Link href="/solicitacoes" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
            Ver todos <ChevronRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="flex items-center gap-2 px-5 py-4 text-xs text-muted-foreground">
            <Inbox className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <p>Nenhum pedido recente por aqui.</p>
          </div>
        ) : (
          <div className="max-h-[320px] divide-y divide-border/60 overflow-y-auto px-4 sm:px-5">
            {items.map((sol) => {
              const statusPres = presentationOf(REQUEST_STATUS, sol.status);
              return (
                <Link
                  key={sol.id}
                  href={`/solicitacoes/${sol.id}`}
                  className="-mx-4 flex flex-wrap items-start justify-between gap-x-3 gap-y-2 px-4 py-3 transition-colors hover:bg-muted/40 sm:-mx-5 sm:px-5"
                >
                  <div className="min-w-0 flex-1 basis-48">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="shrink-0 rounded bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                        {sol.company}
                      </span>
                      <p className="min-w-0 flex-1 basis-32 break-words text-sm font-semibold text-foreground">{sol.title}</p>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatDateTimeFortaleza(sol.createdAt)} · {sol.itemsCount} item(ns)
                    </p>
                  </div>
                  <span className="shrink-0">
                    <StatusBadge label={statusPres.label} tone={statusPres.tone} />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/** Painel de alertas com divisórias contínuas */
export function AlertsPanel({ items, unread }: { items: DashboardAlertItem[]; unread: number }) {
  return (
    <div className="surface-card flex h-full flex-col justify-between" aria-label="Alertas recentes">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
              <Bell className="size-4" aria-hidden />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground">Avisos</h2>
              <p className="text-xs text-muted-foreground">{unread} não lidos</p>
            </div>
          </div>
          <Link href="/alertas" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
            Ver todos <ChevronRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="flex items-center gap-2 px-5 py-4 text-xs text-muted-foreground">
            <Inbox className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <p>Nenhum alerta registrado.</p>
          </div>
        ) : (
          <div className="max-h-[380px] divide-y divide-border/60 overflow-y-auto px-4 sm:px-5">
            {items.map((alerta) => (
              <Link
                key={alerta.id}
                href={alerta.href}
                className="-mx-4 flex items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-muted/40 sm:-mx-5 sm:px-5"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={cn(
                      "mt-1.5 size-2 shrink-0 rounded-full",
                      alerta.unread ? "bg-amber-500" : "bg-muted-foreground/30",
                    )}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-foreground">{alerta.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{alerta.body}</p>
                    <span className="mt-1 block text-[11px] tabular-nums text-muted-foreground/80">
                      {formatDateTimeFortaleza(alerta.at)}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** Card Combinado: Próximas Reuniões + Prazos (60 dias) */
export function AgendaAndDeadlinesPanel({
  meetings,
  deadlines,
}: {
  meetings: { id: string; title: string; company: string; scheduledAt: string }[];
  deadlines: DashboardDeadline[];
}) {
  const meeting = meetings[0];
  const deadline = deadlines[0];

  return (
    <div className="surface-card flex h-full flex-col p-4 sm:p-5" aria-label="Agenda e prazos">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            <Calendar className="size-4" aria-hidden />
          </div>
          <h2 className="text-sm font-bold text-foreground">Agenda & Prazos (60 dias)</h2>
        </div>
        <Link href="/reunioes" className="shrink-0 text-xs font-semibold text-primary hover:underline">
          Ver todos
        </Link>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Sub-bloco Reunião */}
        {meeting ? (
          <Link
            href="/reunioes"
            className="flex min-w-0 flex-col justify-between gap-2 rounded-xl border border-border/70 bg-secondary/40 p-3.5 transition-colors hover:bg-secondary/70"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="max-w-full truncate rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold tracking-wider text-amber-800 uppercase dark:bg-amber-500/20 dark:text-amber-300">
                Reunião · {meeting.company}
              </span>
              <span className="shrink-0 text-[11px] font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                {formatDateTimeFortaleza(meeting.scheduledAt)}
              </span>
            </div>
            <p className="line-clamp-2 break-words text-sm font-semibold text-foreground">
              {meeting.title}
            </p>
          </Link>
        ) : (
          <div className="flex min-h-24 items-center justify-center rounded-xl border border-dashed border-border bg-secondary/30 p-3 text-center text-xs text-muted-foreground">
            Nenhuma reunião agendada
          </div>
        )}

        {/* Sub-bloco Contrato / Ata */}
        {deadline ? (
          <Link
            href={deadline.href}
            className="flex min-w-0 flex-col justify-between gap-2 rounded-xl border border-border/70 bg-secondary/40 p-3.5 transition-colors hover:bg-secondary/70"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                {deadline.kind === "contract" ? "Contrato" : "Ata"}
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums whitespace-nowrap",
                  deadline.days <= 15
                    ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
                )}
              >
                Vence em {deadline.days}d
              </span>
            </div>
            <p className="truncate font-mono text-sm font-bold text-foreground">{deadline.label}</p>
          </Link>
        ) : (
          <div className="flex min-h-24 items-center justify-center rounded-xl border border-dashed border-border bg-secondary/30 p-3 text-center text-xs text-muted-foreground">
            Nenhum prazo próximo
          </div>
        )}
      </div>
    </div>
  );
}

/** Card: Andamento dos processos (legado — visão principal no HomeOverview). */
export function StatusDistribution({
  rows,
  total,
}: {
  rows: { status: string; count: number }[];
  total: number;
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex-1 flex flex-col justify-between" aria-label="Andamento dos processos">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <h2 className="text-sm font-bold text-slate-900">Andamento dos processos</h2>
      </div>

      {total === 0 ? (
        <div className="p-4 text-center text-xs text-slate-400">
          Nenhum processo neste recorte.
        </div>
      ) : (
        <div className="space-y-3 my-auto">
          {rows.map((row) => {
            const pct = total === 0 ? 0 : Math.round((row.count / total) * 100);
            const presentation = presentationOf(PROCESS_STATUS, row.status);
            const cor =
              row.status === "concluido"
                ? "bg-emerald-500"
                : row.status === "em_andamento"
                  ? "bg-[#0F2942]"
                  : "bg-amber-500";

            return (
              <div key={row.status} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-600">{presentation.label}</span>
                  <span className="font-bold text-slate-900">{row.count}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${cor}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Mantido para foco em Prazos específico */
export function DeadlinesPanel({ items }: { items: DashboardDeadline[] }) {
  return (
    <section className="surface-card flex h-full flex-col p-4 sm:p-5" aria-label="Prazos próximos">
      <div className="mb-3 flex items-center gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <CalendarClock className="size-4" aria-hidden />
        </div>
        <h2 className="text-sm font-bold text-foreground">Prazos (60 dias)</h2>
      </div>
      {items.length === 0 ? (
        <div className="p-6 text-center text-xs text-muted-foreground">Nenhum contrato ou ata vence nos próximos 60 dias neste recorte.</div>
      ) : (
        <div className="divide-y divide-border/60">
          {items.map((item) => (
            <Link
              key={`${item.kind}-${item.id}`}
              href={item.href}
              className="-mx-2 flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/40"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase">
                  {item.kind === "contract" ? "Contrato" : "Ata"}
                </span>
                <span className="block truncate text-sm font-medium text-foreground">{item.label}</span>
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums whitespace-nowrap",
                  item.days <= 15
                    ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
                )}
              >
                {item.days} d
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/** Mantido para compatibilidade */
export function UpcomingMeetingsPanel({
  items,
}: {
  items: { id: string; title: string; company: string; scheduledAt: string }[];
}) {
  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col p-5" aria-label="Próximas reuniões">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
            <CalendarDays className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">Próximas Reuniões</h2>
        </div>
        <Link href="/reunioes" className="text-xs font-semibold text-[#0F2942] hover:underline">
          Ver todos
        </Link>
      </div>
      {items.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-400">Nenhuma reunião agendada para os próximos dias.</div>
      ) : (
        <div className="divide-y divide-slate-100">
          {items.map((m) => (
            <Link
              key={m.id}
              href="/reunioes"
              className="py-3 flex items-start gap-3 hover:bg-slate-50 transition-colors block"
            >
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">{m.company}</span>
                <p className="truncate text-sm font-medium text-slate-800 mt-1">{m.title}</p>
                <time className="mt-0.5 block text-xs text-amber-600 font-medium">
                  {formatDateTimeFortaleza(m.scheduledAt)}
                </time>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/** Mantido para compatibilidade */
export function DeliveriesSummaryPanel({
  delivered,
  pending,
}: {
  delivered: number;
  pending: number;
}) {
  const total = delivered + pending;
  const progressPct = total > 0 ? Math.round((delivered / total) * 100) : 100;

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col p-5" aria-label="Resumo de entregas">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
          <Truck className="w-4 h-4" />
        </div>
        <h2 className="text-sm font-bold text-slate-900">Entregas & Atendimento</h2>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <span className="text-[0.68rem] font-semibold tracking-wider text-emerald-800 uppercase">Realizadas</span>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-emerald-700">{delivered} un</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <span className="text-[0.68rem] font-semibold tracking-wider text-amber-800 uppercase">Pendentes</span>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-amber-700">{pending} un</p>
          </div>
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
            <span>Taxa de conclusão de entregas</span>
            <span className="font-semibold tabular-nums text-slate-700">{progressPct}%</span>
          </div>
          <ProgressBar value={progressPct} label="Taxa de entregas" showValue={false} />
        </div>
      </div>
    </section>
  );
}
