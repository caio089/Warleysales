import "server-only";
import { cache } from "react";
import type { Actor } from "@/shared/lib/authz/policy";
import { ok, type Result } from "@/shared/lib/result";
import type { Services } from "./container";
import type { ScreenContext } from "./screen";

/** Mapas id → rótulo usados pelas telas (nunca confiam em dados do cliente). */
export interface Lookups {
  councils: { id: string; label: string }[];
  councilLabel: Record<string, string>;
  materials: { id: string; label: string }[];
  materialLabel: Record<string, string>;
  /** Nome do material, sem o código interno. */
  materialName: Record<string, string>;
}

/**
 * Memoiza lookups no escopo da requisição SSR (React.cache) por (services, actor) e consulta
 * órgãos e materiais em paralelo para evitar round-trips sequenciais.
 */
const loadLookupsCached = cache(async (services: Services, actor: Actor): Promise<Result<Lookups>> => {
  const [councils, materials] = await Promise.all([
    services.councils.list(actor),
    services.inventory.listMaterials(actor),
  ]);
  if (!councils.ok) return councils;
  if (!materials.ok) return materials;
  const materialRows = materials.data;
  const councilRows = councils.data.map((c) => ({ id: c.id, label: c.acronym }));
  return ok({
    councils: councilRows,
    councilLabel: Object.fromEntries(councilRows.map((c) => [c.id, c.label])),
    materials: materialRows.map((m) => ({ id: m.id, label: `${m.code} — ${m.name}` })),
    materialLabel: Object.fromEntries(materialRows.map((m) => [m.id, `${m.code} — ${m.name}`])),
    materialName: Object.fromEntries(materialRows.map((m) => [m.id, m.name])),
  });
});

export async function loadLookups({ services, actor }: ScreenContext): Promise<Result<Lookups>> {
  return loadLookupsCached(services, actor);
}
