"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ActionForm } from "@/shared/ui/forms/action-form";
import { SelectField, TextAreaField, TextField } from "@/shared/ui/forms/fields";
import { addDays, formatDateOnly, isValidDateOnly } from "@/shared/lib/time";
import { categories, eventHistory, localInput, period, selectEvents, shiftPeriod, type AgendaEvent, type View } from "@/modules/calendar/agenda";
import { councilShortLabel, councilToneClasses } from "@/modules/calendar/council-display";
import { saveAppointment, scheduleFollowUp } from "@/modules/calendar/appointment-actions";
import { cn } from "@/lib/utils";

const views: Record<View, string> = { mes: "Mês", semana: "Semana", dia: "Dia", agenda: "Agenda" };
const statusLabels = { agendado: "Agendado", realizado: "Realizado", cancelado: "Cancelado" } as const;
const dateLabel = (day: string) => new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC", weekday: "short", day: "numeric", month: "short",
}).format(new Date(day));
const monthLabel = (day: string) => new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC", month: "long", year: "numeric",
}).format(new Date(day));
const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}:00`);
type FormState = { day: string; time: string; origin?: AgendaEvent };
type Option = { value: string; label: string };
type Person = Option & { councilId: string };
type MonthPlan = {
  id: string; month: string; councilId: string; title: string; href: string; personId?: string;
};

export function AgendaBoard({ today, initialDate, initialCouncil, events, councils, writable, people, monthPlans, initialView = "mes" }: {
  today: string; initialDate: string; initialCouncil: string; events: AgendaEvent[];
  councils: Option[]; writable: Option[]; people: Person[];
  monthPlans: MonthPlan[];
  initialView?: View;
}) {
  const [view, setView] = useState<View>(initialView);
  const [date, setDate] = useState(initialDate);
  const [openDayList, setOpenDayList] = useState<string | null>(null);
  const [council, setCouncil] = useState(initialCouncil);
  const [type, setType] = useState("");
  const [person, setPerson] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState<FormState | null>(null);
  const [followUp, setFollowUp] = useState<AgendaEvent | null>(null);
  const [showAllHours, setShowAllHours] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const editedStart = useRef("");
  const writableCouncils = writable.filter((option) => !council || option.value === council);
  const scopedPeople = [...new Map(people.filter((p) => !council || p.councilId === council).map((p) => [p.value, p])).values()];
  const { first, count } = period(date, view);
  const days = Array.from({ length: count }, (_, i) => addDays(first, i));
  const filtered = useMemo(() => selectEvents(events, type, person, council), [events, type, person, council]);
  const byDay = useMemo(() => {
    const grouped = new Map<string, AgendaEvent[]>();
    for (const event of filtered) {
      const endDay = event.endsAt ? localInput(new Date(new Date(event.endsAt).getTime() - 1).toISOString()).slice(0, 10) : event.day;
      for (let day = event.day < first ? first : event.day; day <= endDay && day <= addDays(first, count - 1); day = addDays(day, 1)) {
        if (!grouped.has(day)) grouped.set(day, []);
        grouped.get(day)!.push(event);
      }
    }
    return grouped;
  }, [filtered, first, count]);
  const selected = events.find((event) => event.id === selectedId);
  const history = selected ? eventHistory(events, selected) : [];
  const open = Boolean(form || selected || followUp);
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);
  const close = () => { setForm(null); setFollowUp(null); setSelectedId(""); };
  const create = (day: string, time = "09:00") => {
    editedStart.current = "";
    setSelectedId("");
    setForm({ day, time });
  };
  const show = (event: AgendaEvent) => { setForm(null); setFollowUp(null); setSelectedId(event.id); };

  const councilAcronym = (councilId: string) => councils.find((c) => c.value === councilId)?.label ?? "";

  const eventButton = (event: AgendaEvent, compact = false, dense = false) => {
    const acronym = councilAcronym(event.councilId);
    const meta = `${event.time ? `${event.time} · ` : ""}${categories[event.type]}${event.status && event.status !== "agendado" ? ` · ${statusLabels[event.status]}` : ""}`;
    return (
      <button key={event.id} type="button" onClick={() => show(event)}
        className={cn(
          "block w-full min-w-0 rounded-lg border-l-4 text-left transition-colors hover:brightness-[0.97] focus-visible:outline-2 focus-visible:outline-ring",
          dense ? "px-1.5 py-1" : compact ? "px-2 py-1" : "px-3 py-2",
          councilToneClasses(acronym, event.councilId),
          event.status && event.status !== "agendado" && "opacity-70",
        )}>
        {dense ? (
          <span className="flex min-w-0 items-center gap-1 leading-tight">
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-foreground">{councilShortLabel(acronym)}</span>
            <span className="min-w-0 truncate text-[11px] font-medium">{event.title}</span>
          </span>
        ) : compact ? (
          <>
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-tight">
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-foreground">{councilShortLabel(acronym)}</span>
              <span className="min-w-0 truncate text-[11px] font-medium opacity-85">{meta}</span>
            </span>
            <span className="mt-0.5 block break-words text-xs font-medium leading-snug line-clamp-2">{event.title}</span>
          </>
        ) : (
          <>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-foreground">{councilShortLabel(acronym)}</span>
              <span className="text-xs font-semibold opacity-90">{meta}</span>
            </span>
            <span className="mt-0.5 block break-words text-sm font-medium">{event.title}</span>
          </>
        )}
      </button>
    );
  };

  const agendaDays = days.filter((day) => byDay.has(day));
  const undatedPlans = type && type !== "processo" ? [] : monthPlans.filter((plan) =>
    plan.month === date.slice(0, 7) && (!council || plan.councilId === council) && (!person || plan.personId === person));
  const formStart = form ? `${form.day}T${form.time}` : "";
  const formEnd = form ? localInput(new Date(new Date(`${formStart}:00-03:00`).getTime() + 30 * 60_000).toISOString()) : "";
  const previousStart = followUp?.startsAt ?? (followUp ? new Date(`${followUp.day}T${followUp.time ?? "09:00"}:00-03:00`).toISOString() : "");
  const previousEnd = followUp?.endsAt ?? (previousStart ? new Date(new Date(previousStart).getTime() + 30 * 60_000).toISOString() : "");
  const nextStart = followUp ? `${addDays(followUp.day, 1)}T${followUp.time ?? "09:00"}` : "";
  const previousDuration = previousStart && previousEnd ? Math.max(30 * 60_000, new Date(previousEnd).getTime() - new Date(previousStart).getTime()) : 30 * 60_000;
  const nextEnd = nextStart ? localInput(new Date(new Date(`${nextStart}:00-03:00`).getTime() + previousDuration).toISOString()) : "";
  return (
    <section aria-label="Agenda do calendário" className="mb-8 min-w-0 space-y-4 print:hidden">
      <div className="surface-card space-y-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1">
              <Button variant="outline" size="icon-sm" aria-label="Período anterior" onClick={() => setDate(shiftPeriod(date, view, -1))}><ChevronLeft className="size-4" /></Button>
              <Button variant="outline" size="sm" onClick={() => setDate(today)}>Hoje</Button>
              <Button variant="outline" size="icon-sm" aria-label="Próximo período" onClick={() => setDate(shiftPeriod(date, view, 1))}><ChevronRight className="size-4" /></Button>
            </div>
            <h2 className="min-w-0 font-heading text-lg font-semibold capitalize tracking-tight text-primary sm:text-xl" aria-live="polite">
              {view === "mes" ? monthLabel(date) : view === "dia" ? dateLabel(date) : `${formatDateOnly(first)} – ${formatDateOnly(days.at(-1)!)}`}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border/80 bg-secondary/50 p-1" role="group" aria-label="Visualização">
              {Object.entries(views).map(([key, label]) => (
                <Button
                  key={key}
                  size="sm"
                  aria-pressed={key === view}
                  variant={key === view ? "default" : "ghost"}
                  className="h-7 px-2.5 text-xs"
                  onClick={() => setView(key as View)}
                >
                  {label}
                </Button>
              ))}
            </div>
            {writableCouncils.length > 0 && <Button size="sm" onClick={() => create(date)}><Plus className="size-4" aria-hidden /> Novo compromisso</Button>}
          </div>
        </div>
        <div className="grid gap-2.5 border-t border-border/60 pt-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="grid min-w-0 gap-1 text-xs font-medium text-muted-foreground">Ir para data
            <Input type="date" className="h-9 text-sm text-foreground" value={date} onChange={(e) => { if (isValidDateOnly(e.target.value)) setDate(e.target.value); }} />
          </label>
          <label className="grid min-w-0 gap-1 text-xs font-medium text-muted-foreground">Órgão
            <select className="h-9 w-full min-w-0 rounded-lg border border-input bg-card px-2.5 text-sm font-medium text-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20 focus-visible:outline-none" value={council} onChange={(e) => { setCouncil(e.target.value); setPerson(""); }}>
              <option value="">Órgãos acessíveis</option>{councils.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-xs font-medium text-muted-foreground">Tipo de evento
            <select className="h-9 w-full min-w-0 rounded-lg border border-input bg-card px-2.5 text-sm font-medium text-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20 focus-visible:outline-none" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Todos</option>{Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-xs font-medium text-muted-foreground">Colaborador
            <select className="h-9 w-full min-w-0 rounded-lg border border-input bg-card px-2.5 text-sm font-medium text-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20 focus-visible:outline-none" value={person} onChange={(e) => setPerson(e.target.value)}>
              <option value="">Todos</option>{scopedPeople.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      {view === "mes" && <>
        <div className="surface-card p-2 sm:p-3">
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((weekday) => (
              <span className="py-1.5 text-center text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase" key={weekday}>
                {weekday}
              </span>
            ))}
            {days.map((day) => {
              const entries = byDay.get(day) ?? [];
              const isToday = day === today;
              const isSelected = day === date;
              const extra = Math.max(0, entries.length - 1);
              const listOpen = openDayList === day;
              return <div key={day} style={day === first ? { gridColumnStart: new Date(first).getUTCDay() + 1 } : undefined}
                className={cn(
                  "relative flex min-h-[4.25rem] min-w-0 flex-col rounded-xl border p-1 transition-colors sm:p-1.5 lg:min-h-[6.75rem]",
                  listOpen && "z-30",
                  isSelected
                    ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                    : "border-border/70 bg-card hover:border-primary/30",
                )}>
                <button type="button" aria-label={`${dateLabel(day)}: ${entries.length} eventos`} aria-pressed={isSelected} aria-current={isToday ? "date" : undefined}
                  className="mb-1 flex w-full shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg py-0.5 text-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ring lg:flex-row lg:justify-between lg:px-1" onClick={() => { setDate(day); setOpenDayList(null); }}>
                  <span className={cn(
                    "inline-flex size-6 items-center justify-center rounded-full text-xs tabular-nums",
                    isToday ? "bg-primary text-primary-foreground" : "text-foreground",
                  )}>
                    {Number(day.slice(-2))}
                  </span>
                  {entries.length > 0 ? (
                    <span className="inline-flex items-center rounded-full bg-secondary px-1.5 py-0.2 text-[10px] font-semibold tabular-nums text-primary lg:hidden">
                      {entries.length}
                    </span>
                  ) : (
                    <span className="block text-[10px] lg:hidden">&nbsp;</span>
                  )}
                </button>
                <div className="hidden min-h-0 flex-1 flex-col justify-end gap-1 lg:flex">
                  {entries[0] ? eventButton(entries[0], true, true) : null}
                  {extra > 0 && (
                    <button
                      type="button"
                      aria-expanded={listOpen}
                      aria-label={`Ver mais ${extra} ${extra === 1 ? "evento" : "eventos"} em ${dateLabel(day)}`}
                      className="relative z-20 shrink-0 rounded-md px-1.5 py-1 text-left text-[11px] font-semibold text-primary transition-colors hover:bg-primary/10"
                      onClick={(event) => {
                        event.stopPropagation();
                        setDate(day);
                        setOpenDayList(listOpen ? null : day);
                      }}
                    >
                      +{extra} {extra === 1 ? "evento" : "eventos"}
                    </button>
                  )}
                </div>
                {listOpen && (
                  <>
                    <button type="button" aria-label="Fechar eventos do dia" className="fixed inset-0 z-30 cursor-default bg-transparent" onClick={() => setOpenDayList(null)} />
                    <div className="absolute inset-x-0 top-full z-40 mt-1 max-h-72 space-y-1 overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-lg">
                      {entries.map((event) => eventButton(event, true, true))}
                    </div>
                  </>
                )}
              </div>;
            })}
          </div>
        </div>
        <section className="surface-card space-y-2.5 p-4" aria-label="Eventos do dia selecionado">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-base font-semibold capitalize text-primary">{dateLabel(date)}</h3>
            {writableCouncils.length > 0 && <Button variant="outline" size="sm" onClick={() => create(date)}>Adicionar neste dia</Button>}
          </div>
          <div className="space-y-2">
            {(byDay.get(date) ?? []).map((event) => eventButton(event))}
            {!byDay.has(date) && <p className="text-sm text-muted-foreground">Nenhum evento neste dia.</p>}
          </div>
        </section>
        {undatedPlans.length > 0 && <section className="surface-card space-y-2.5 p-4" aria-label="Prazos sem dia definido">
          <h3 className="font-heading text-base font-semibold text-primary">Prazos sem dia definido</h3>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {undatedPlans.map((plan) => {
              const acronym = councilAcronym(plan.councilId);
              return (
                <li key={plan.id} className="min-w-0">
                  <Link href={plan.href}
                    className={cn("block h-full w-full min-w-0 rounded-lg border-l-4 px-3 py-2 text-left transition-colors hover:brightness-[0.97] focus-visible:outline-2 focus-visible:outline-ring", councilToneClasses(acronym, plan.councilId))}>
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-foreground">{councilShortLabel(acronym)}</span>
                    <span className="mt-0.5 block break-words text-sm font-medium">{plan.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>}
      </>}

      {(view === "semana" || view === "dia") && <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{showAllHours ? "Mostrando grade completa (00h–23h)" : "Focando horário comercial (07h–20h) e horários com compromissos"}</span>
          <Button type="button" variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setShowAllHours((v) => !v)}>
            {showAllHours ? "Focar 07h–20h" : "Mostrar 24 horas"}
          </Button>
        </div>
        <div className={cn("grid min-w-0 gap-2", view === "semana" && "md:grid-cols-2 xl:grid-cols-7")}>
        {days.map((day) => {
          const entries = byDay.get(day) ?? [];
          const isToday = day === today;
          const showSlotsOnMobile = view !== "semana" || day === date;
          const visibleHours = showAllHours
            ? hours
            : hours.filter((hour) => {
                const h = Number(hour.slice(0, 2));
                if (h >= 7 && h <= 20) return true;
                return entries.some((e) => e.time && (e.day < day ? hour === "00:00" : e.time.slice(0, 2) === hour.slice(0, 2)));
              });
          return <section key={day} className={cn("surface-card min-w-0 space-y-2 p-2.5", isToday && "border-primary/40 ring-1 ring-primary/20")} aria-label={dateLabel(day)}>
            <h3 className={cn("text-sm font-semibold capitalize", isToday ? "text-primary" : "text-foreground")}>{dateLabel(day)}</h3>
            {entries.filter((event) => !event.time).map((event) => eventButton(event, true))}
            {view === "semana" && !showSlotsOnMobile && <div className="space-y-2 md:hidden">
              {entries.filter((event) => event.time).map((event) => eventButton(event, true))}
              <Button size="sm" variant="outline" onClick={() => setDate(day)}>Ver horários</Button>
            </div>}
            <div className={cn("space-y-1", !showSlotsOnMobile && "hidden md:block")}>
              {visibleHours.map((hour) => {
                const hourEvents = entries.filter((e) => e.time && (e.day < day ? hour === "00:00" : e.time.slice(0, 2) === hour.slice(0, 2)));
                const occupied = entries.some((e) => {
                  if (!e.time) return false;
                  const start = e.day < day ? "00:00" : e.time;
                  const end = e.endsAt ? localInput(e.endsAt) : null;
                  const endTime = end && end.slice(0, 10) === day ? end.slice(-5) : "24:00";
                  return start.slice(0, 2) === hour.slice(0, 2) || Boolean(end && start <= hour && hour < endTime);
                });
                return <div key={hour} className="space-y-1 border-t border-border/60 pt-1">
                  {writableCouncils.length > 0 ? <button type="button" aria-label={`Adicionar em ${dateLabel(day)} às ${hour}`} onClick={() => create(day, hour)}
                    className="flex w-full justify-between gap-1 rounded px-1 py-0.5 text-xs tabular-nums transition-colors hover:bg-secondary/70 focus-visible:outline-2 focus-visible:outline-ring"><span className="font-medium text-foreground/80">{hour}</span><span className={occupied ? "font-medium text-primary" : "text-muted-foreground/70"}>{occupied ? "Ocupado" : "Livre"}</span></button>
                    : <p className="flex justify-between gap-1 px-1 text-xs tabular-nums"><span className="font-medium text-foreground/80">{hour}</span><span className={occupied ? "font-medium text-primary" : "text-muted-foreground/70"}>{occupied ? "Ocupado" : "Livre"}</span></p>}
                  {hourEvents.map((event) => eventButton(event, true))}
                </div>;
              })}
            </div>
          </section>;
        })}
        </div>
      </div>}

      {view === "agenda" && <div className="space-y-3">
        {agendaDays.length === 0 && <p className="surface-card p-4 text-muted-foreground">Nenhum evento no período.</p>}
        {agendaDays.map((day) => <section key={day} className="surface-card space-y-2 p-4">
          <h3 className="font-semibold capitalize">{dateLabel(day)}</h3>
          {byDay.get(day)!.map((event) => eventButton(event))}
        </section>)}
      </div>}

      <dialog ref={dialog} onClose={close} aria-labelledby="agenda-dialog-heading"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border bg-popover p-4 text-popover-foreground shadow-xl backdrop:bg-black/40 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="agenda-dialog-heading" className="text-lg font-semibold">{followUp ? "Registrar andamento e agendar próximo" : form ? "Novo compromisso" : selected?.title}</h2>
          <Button variant="outline" size="sm" onClick={close}>Fechar</Button>
        </div>
        {followUp ? <ActionForm key={`follow-up:${followUp.id}`} action={scheduleFollowUp}
          submitLabel="Registrar e agendar próximo" pendingLabel="Registrando…" resetOnSuccess={false} refreshOnSuccess={false}
          onSuccess={() => { setDate((editedStart.current || nextStart).slice(0, 10)); close(); }}
          hiddenFields={{
            previousId: followUp.appointmentId ?? "", councilId: followUp.councilId,
            title: followUp.title, description: followUp.description ?? "", eventType: followUp.type,
            sourceType: followUp.sourceType ?? "", sourceId: followUp.sourceId ?? "", sourceHref: followUp.href ?? "",
            previousStart, previousEnd,
          }}>
          {(errors) => <>
            <p className="rounded-lg border bg-muted/40 p-3 text-sm">
              A ocorrência de {formatDateOnly(followUp.day)} será preservada no histórico. Uma nova ocorrência será criada para o próximo acompanhamento.
            </p>
            <TextAreaField name="outcome" label="O que aconteceu nesta etapa?" required
              placeholder="Ex.: proposta enviada; órgão informou que continua em análise." errors={errors.outcome} />
            <TextAreaField name="reason" label="Motivo ou objetivo do próximo acompanhamento" required
              placeholder="Ex.: cobrar retorno do órgão e confirmar a análise da proposta." errors={errors.reason} />
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              <TextField name="nextStart" label="Próximo acompanhamento" type="datetime-local" required defaultValue={nextStart}
                onChange={(event) => { editedStart.current = event.target.value; }} errors={errors.nextStart} />
              <TextField name="nextEnd" label="Término previsto" type="datetime-local" required defaultValue={nextEnd} errors={errors.nextEnd} />
            </div>
          </>}
        </ActionForm> : form ? <ActionForm key={form.origin?.id ?? formStart} action={saveAppointment} submitLabel="Salvar compromisso" onSuccess={() => { setDate((editedStart.current || formStart).slice(0, 10)); close(); }}
          hiddenFields={form.origin?.sourceType && form.origin.sourceId ? {
            sourceType: form.origin.sourceType,
            sourceId: form.origin.sourceId,
            sourceHref: form.origin.href ?? "",
            eventType: form.origin.type,
          } : undefined}>
          {(errors) => <>
            {form.origin?.sourceId ? <p className="rounded-lg border bg-muted/40 p-3 text-sm">Este horário continua ligado ao registro que já está no calendário. Não nasce um segundo compromisso solto.</p> : null}
            <SelectField name="councilId" label="Órgão" required options={writableCouncils} defaultValue={form.origin?.councilId || council || (writableCouncils.length === 1 ? writableCouncils[0].value : "")} errors={errors.councilId} />
            <TextField name="title" label="Título" required defaultValue={form.origin?.title ?? ""} errors={errors.title} />
            <TextAreaField name="description" label="Descrição" defaultValue={form.origin?.description ?? ""} errors={errors.description} />
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              <TextField name="start" label="Início (Fortaleza)" type="datetime-local" required defaultValue={formStart} onChange={(e) => { editedStart.current = e.target.value; }} errors={errors.start} />
              <TextField name="end" label="Término (Fortaleza)" type="datetime-local" required defaultValue={formEnd} errors={errors.end} />
            </div>
          </>}
        </ActionForm> : selected && <div className="space-y-3 text-sm">
          <p>{categories[selected.type]} · {formatDateOnly(selected.day)}{selected.time ? ` às ${selected.time}` : " · Sem horário registrado"}{selected.until ? ` até ${selected.until}` : ""}</p>
          <p>{councils.find((c) => c.value === selected.councilId)?.label}</p>
          {selected.personId && people.some((p) => p.value === selected.personId) && <p>Colaborador: {people.find((p) => p.value === selected.personId)?.label}</p>}
          {selected.description && <p className="whitespace-pre-wrap break-words rounded-lg bg-muted/40 p-3">{selected.description}</p>}
          {history.length > 1 || history.some((entry) => entry.outcome) ? <section className="space-y-2 border-t border-border/70 pt-3" aria-label="Histórico de acompanhamentos">
            <h3 className="font-semibold">Histórico de acompanhamentos</h3>
            <ol className="space-y-2.5">
              {history.map((entry) => <li key={entry.id} className="rounded-lg border border-border/70 p-3">
                <p className="font-medium">{formatDateOnly(entry.day)}{entry.time ? ` às ${entry.time}` : ""} · {statusLabels[entry.status ?? "agendado"]}</p>
                {entry.outcome && <p className="mt-1 whitespace-pre-wrap">{entry.outcome}</p>}
                {entry.rescheduleReason && <p className="mt-1 text-muted-foreground">Próximo passo: {entry.rescheduleReason}</p>}
              </li>)}
            </ol>
          </section> : null}
          <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
            {selected.followUpEligible && <Button onClick={() => { editedStart.current = ""; setFollowUp(selected); setSelectedId(""); }}>
              Registrar andamento e agendar próximo
            </Button>}
            {selected.href && <Link className={buttonVariants({ variant: "outline" })} href={selected.href} onClick={(event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.current?.close();
            }}>Abrir registro original</Link>}
            {!selected.appointmentId && selected.sourceType && selected.sourceId && selected.followUpEligible && (
              <Button variant="outline" onClick={() => { editedStart.current = ""; setForm({ day: selected.day, time: selected.time ?? "09:00", origin: selected }); setSelectedId(""); }}>
                Guardar na agenda sem digitar de novo
              </Button>
            )}
          </div>
        </div>}
      </dialog>
    </section>
  );
}
