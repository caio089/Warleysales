"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { runAction } from "@/server/action-runner";
import { createSessionClient } from "@/server/supabase/session-client";
import { can } from "@/shared/lib/authz/policy";
import { fail, ok } from "@/shared/lib/result";
import type { ActionState } from "@/shared/ui/forms/action-state";
import { parseLocalInstant } from "./agenda";

const eventTypes = ["reuniao", "contrato", "ata", "processo", "sessao_publica", "tarefa", "compromisso"] as const;

const input = z.object({
  councilId: z.uuid(),
  title: z.string().trim().min(3).max(200),
  description: z.string().trim().max(2000),
  start: z.string(),
  end: z.string(),
  sourceType: z.string().trim().min(1).max(80).optional(),
  sourceId: z.string().trim().min(1).max(200).optional(),
  sourceHref: z.string().trim().max(1000).optional(),
  eventType: z.enum(eventTypes).optional(),
});

export async function saveAppointment(_state: ActionState, form: FormData): Promise<ActionState> {
  const result = await runAction(async ({ actor }) => {
    const parsed = input.safeParse({
      councilId: form.get("councilId"),
      title: form.get("title"), description: form.get("description"), start: form.get("start"), end: form.get("end"),
      sourceType: form.get("sourceType") || undefined,
      sourceId: form.get("sourceId") || undefined,
      sourceHref: form.get("sourceHref") || undefined,
      eventType: form.get("eventType") || undefined,
    });
    if (!parsed.success) return fail("VALIDATION", "Confira o título, o órgão e os horários do compromisso.");
    const { councilId, title, description, start, end, sourceType, sourceId, sourceHref, eventType } = parsed.data;
    if (!can(actor, "meeting.manage", councilId)) return fail("FORBIDDEN", "Você não pode editar a agenda deste órgão.");
    const instant = (value: string) => {
      const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(value);
      return match ? parseLocalInstant(match[1], match[2]) : null;
    };
    const startsAt = instant(start), endsAt = instant(end);
    if (!startsAt || !endsAt || startsAt >= endsAt) return fail("VALIDATION", "Informe horários válidos. O término deve ser depois do início.");
    const db = await createSessionClient();
    const sourced = Boolean(sourceType && sourceId);
    const { data, error } = await db.from("calendar_appointments")
      .insert({
        title, description, starts_at: startsAt, ends_at: endsAt, council_id: councilId,
        ...(sourced ? {
          source_type: sourceType,
          source_id: sourceId,
          source_href: sourceHref || null,
          event_type: eventType ?? "compromisso",
        } : {}),
      })
      .select("id").maybeSingle();
    if (error?.code === "23505") return fail("CONFLICT", "Este compromisso já está na agenda.");
    if (error || !data) return fail("FORBIDDEN", "Não foi possível salvar o compromisso neste órgão.");
    revalidatePath("/calendario");
    return ok(true);
  }, "Compromisso salvo.");
  return result;
}

const followUpInput = z.object({
  previousId: z.uuid().optional(),
  councilId: z.uuid(),
  title: z.string().trim().min(3).max(200),
  description: z.string().trim().max(2000),
  eventType: z.enum(["reuniao", "contrato", "ata", "processo", "sessao_publica", "tarefa", "compromisso"]),
  sourceType: z.string().trim().min(1).max(80).optional(),
  sourceId: z.string().trim().min(1).max(200).optional(),
  sourceHref: z.string().trim().max(1000).optional(),
  previousStart: z.iso.datetime({ offset: true }),
  previousEnd: z.iso.datetime({ offset: true }),
  outcome: z.string().trim().min(3).max(2000),
  reason: z.string().trim().min(3).max(1000),
  nextStart: z.string(),
  nextEnd: z.string(),
}).refine((value) => Boolean(value.previousId) || Boolean(value.sourceType && value.sourceId), {
  message: "O evento precisa ter uma origem identificada.",
});

export async function scheduleFollowUp(_state: ActionState, form: FormData): Promise<ActionState> {
  const result = await runAction(async ({ actor }) => {
    const parsed = followUpInput.safeParse({
      previousId: form.get("previousId") || undefined,
      councilId: form.get("councilId"),
      title: form.get("title"),
      description: form.get("description") ?? "",
      eventType: form.get("eventType"),
      sourceType: form.get("sourceType") || undefined,
      sourceId: form.get("sourceId") || undefined,
      sourceHref: form.get("sourceHref") || undefined,
      previousStart: form.get("previousStart"),
      previousEnd: form.get("previousEnd"),
      outcome: form.get("outcome"),
      reason: form.get("reason"),
      nextStart: form.get("nextStart"),
      nextEnd: form.get("nextEnd"),
    });
    if (!parsed.success) return fail("VALIDATION", "Confira o andamento, o motivo e a próxima data.", parsed.error.flatten().fieldErrors);
    const value = parsed.data;
    if (!can(actor, "meeting.manage", value.councilId)) return fail("FORBIDDEN", "Você não pode reagendar eventos deste órgão.");
    const instant = (raw: string) => {
      const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(raw);
      return match ? parseLocalInstant(match[1], match[2]) : null;
    };
    const nextStart = instant(value.nextStart), nextEnd = instant(value.nextEnd);
    if (!nextStart || !nextEnd || nextStart >= nextEnd) return fail("VALIDATION", "Informe horários válidos para o próximo acompanhamento.");
    const db = await createSessionClient();
    const { error } = await db.rpc("schedule_calendar_follow_up", {
      p_previous_id: value.previousId ?? null,
      p_council_id: value.councilId,
      p_title: value.title,
      p_description: value.description,
      p_event_type: value.eventType,
      p_source_type: value.sourceType ?? null,
      p_source_id: value.sourceId ?? null,
      p_source_href: value.sourceHref ?? null,
      p_previous_starts_at: value.previousStart,
      p_previous_ends_at: value.previousEnd,
      p_outcome: value.outcome,
      p_reason: value.reason,
      p_next_starts_at: nextStart,
      p_next_ends_at: nextEnd,
    });
    if (error) return fail("CONFLICT", "Não foi possível registrar o andamento. Atualize a página e tente novamente.");
    revalidatePath("/calendario");
    return ok(true);
  }, "Andamento registrado e próximo acompanhamento agendado.");
  return result;
}
