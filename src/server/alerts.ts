import "server-only";
import { cache } from "react";
import type { AppNotification } from "@/modules/notifications/schemas";
import { can, type Actor } from "@/shared/lib/authz/policy";
import { log } from "@/shared/lib/logger";
import { getServiceClient } from "./supabase/client";
import { isSupabaseConfigured } from "./supabase/config";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CHUNK_SIZE = 200;

type NotificationReference = Pick<AppNotification, "entityType" | "entityId">;
type EntityCouncilRow = { id: string; council_id: string };

/**
 * Conta notificações não lidas do usuário usando HEAD + count no Postgres (zero linhas transferidas),
 * memoizado no escopo da requisição SSR (React.cache) para evitar leituras repetidas no shell.
 */
export const countUnreadAlerts = cache(async (userId: string): Promise<number> => {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return 0;
  try {
    const { count, error } = await getServiceClient()
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("recipient_id", userId)
      .is("read_at", null);
    if (error) {
      log("error", "notifications.count_unread_failed", { message: error.message });
      return 0;
    }
    return count ?? 0;
  } catch (error) {
    log("error", "notifications.count_unread_failed", {
      message: error instanceof Error ? error.message : "desconhecido",
    });
    return 0;
  }
});

async function fetchAuthorizedIds(
  table: "price_registration_atas" | "contracts",
  ids: readonly string[],
  actor: Actor,
): Promise<string[]> {
  if (ids.length === 0) return [];
  const client = getServiceClient();
  const authorized: string[] = [];

  for (let start = 0; start < ids.length; start += CHUNK_SIZE) {
    const chunk = ids.slice(start, start + CHUNK_SIZE);
    const { data, error } = await client
      .from(table)
      .select("id, council_id")
      .in("id", chunk)
      .returns<EntityCouncilRow[]>();
    if (error) {
      log("error", `notifications.resolve_${table}_failed`, { message: error.message });
      continue;
    }
    for (const row of data ?? []) {
      if (can(actor, "council.read", row.council_id)) authorized.push(row.id);
    }
  }
  return authorized;
}

/**
 * Resolve em lote quais atas/contratos referenciados por notificações existem e são legíveis pelo ator.
 * Substitui N+1 chamadas de `atas.get`/`contracts.get` por no máximo 2 consultas leves (id + council_id).
 */
export async function resolveReadableAlertTargets(
  actor: Actor,
  items: readonly NotificationReference[],
): Promise<ReadonlySet<string>> {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return new Set();

  const ataIds = new Set<string>();
  const contractIds = new Set<string>();
  for (const item of items) {
    if (!UUID.test(item.entityId)) continue;
    if (item.entityType === "ata") ataIds.add(item.entityId);
    else if (item.entityType === "contract") contractIds.add(item.entityId);
  }

  if (ataIds.size === 0 && contractIds.size === 0) return new Set();

  try {
    const [readableAtas, readableContracts] = await Promise.all([
      fetchAuthorizedIds("price_registration_atas", [...ataIds], actor),
      fetchAuthorizedIds("contracts", [...contractIds], actor),
    ]);

    const verified = new Set<string>();
    for (const id of readableAtas) verified.add(`ata:${id}`);
    for (const id of readableContracts) verified.add(`contract:${id}`);
    return verified;
  } catch (error) {
    log("error", "notifications.resolve_targets_failed", {
      message: error instanceof Error ? error.message : "desconhecido",
    });
    return new Set();
  }
}
