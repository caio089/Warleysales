import type { Metadata } from "next";
import { Suspense } from "react";
import { buildAtaBalanceRows } from "@/app/(app)/atas/ata-balance-panel";
import { loadLookups, type Lookups } from "@/server/lookups";
import { loadScreen } from "@/server/screen";
import type { Services } from "@/server/container";
import type { Actor } from "@/shared/lib/authz/policy";
import { ok, type Result } from "@/shared/lib/result";
import { LoadingState } from "@/shared/ui/feedback-states";
import { PageHeader } from "@/shared/ui/page-header";
import { Screen } from "@/shared/ui/screen";
import { NewContractForm, type ContractAtaOption } from "./new-contract-form";

const PROCESS_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type LockedContract = {
  councilId: string;
  councilLabel: string;
  processId: string;
  processLabel: string;
  processNumber: string;
  object: string;
  defaultValue: number | null;
  defaultSupplierId?: string | null;
  validityStartDate: string | null;
  requestMaterials: { materialId: string; name: string; quantity: number }[];
  atas: ContractAtaOption[];
  suppliers: { value: string; label: string; cnpj: string | null }[];
};

/** Mesmo rascunho da aba do processo: materiais, vigência, valor, fornecedor e atas. */
async function contractDraft(
  ctx: { services: Services; actor: Actor },
  processId: string,
  lookups: Lookups,
): Promise<Result<LockedContract | null>> {
  const detail = await ctx.services.processes.getDetail(ctx.actor, processId);
  if (!detail.ok) return detail.code === "NOT_FOUND" ? ok(null) : detail;
  const councilId = detail.data.view.process.councilId;
  const [request, atas, suppliers, formalization] = await Promise.all([
    ctx.services.purchases.findLinkedByProcess(ctx.actor, processId),
    ctx.services.atas.list(ctx.actor, { id: processId, councilId }),
    ctx.services.suppliers.list(ctx.actor),
    ctx.services.formalizations.getByProcess(ctx.actor, processId),
  ]);
  if (!request.ok) return request;
  if (!atas.ok) return atas;
  if (!suppliers.ok) return suppliers;
  if (!formalization.ok) return formalization;
  const process = detail.data.view.process;
  return ok({
    councilId,
    councilLabel: lookups.councilLabel[councilId] ?? "Órgão",
    processId,
    processLabel: `${process.number} — ${process.title}`,
    processNumber: process.number,
    object: process.title,
    defaultValue: formalization.data?.contractedValue ?? request.data?.estimatedValue ?? process.estimatedValue ?? null,
    defaultSupplierId: formalization.data?.supplierId ?? null,
    validityStartDate: process.validityStartDate ?? null,
    requestMaterials: (request.data?.items ?? []).map((item) => ({
      materialId: item.materialId,
      name: lookups.materialName[item.materialId] ?? "Item",
      quantity: item.quantity,
    })),
    atas: atas.data
      .filter((item) => item.ata.processId === processId)
      .map((item) => ({
        id: item.ata.id,
        number: item.ata.number,
        supplierId: item.ata.supplierId,
        supplierName: suppliers.data.find((supplier) => supplier.id === item.ata.supplierId)?.name ?? null,
        status: item.ata.status === "rascunho" ? "Rascunho" : item.validity === "vigente" ? "Vigente" : "Vencida",
        items: buildAtaBalanceRows(item, lookups.materialLabel),
      })),
    suppliers: suppliers.data
      .filter((supplier) => supplier.active)
      .map((supplier) => ({ value: supplier.id, label: supplier.name, cnpj: supplier.cnpj })),
  });
}

export const metadata: Metadata = { title: "Novo contrato" };

async function Content({ processId }: { processId?: string }) {
  const result = await loadScreen(async (ctx) => {
    const lookups = await loadLookups(ctx);
    if (!lookups.ok) return lookups;
    const locked = processId && PROCESS_ID.test(processId)
      ? await contractDraft(ctx, processId, lookups.data)
      : ok(null);
    if (!locked.ok) return locked;
    const processes = await ctx.services.processes.list(ctx.actor);
    if (!processes.ok) return processes;
    const suppliers = await ctx.services.suppliers.list(ctx.actor);
    if (!suppliers.ok) return suppliers;
    return ok({
      locked: locked.data,
      lookups: lookups.data,
      suppliers: suppliers.data.filter((supplier) => supplier.active).map((supplier) => ({ value: supplier.id, label: supplier.name, cnpj: supplier.cnpj })),
      processes: processes.data.map((view) => ({
        value: view.process.id,
        label: `${view.process.number} — ${view.process.title}`,
        councilId: view.process.councilId,
      })),
    });
  });
  return (
    <Screen result={result}>
      {(data) => (
        <div className="surface-card w-full max-w-3xl p-4 sm:p-6">
          {data.locked ? (
            <NewContractForm councils={[]} processes={[]} suppliers={data.locked.suppliers} lockedProcess={data.locked} />
          ) : (
            <NewContractForm
              councils={data.lookups.councils.map((c) => ({ value: c.id, label: c.label }))}
              processes={data.processes}
              suppliers={data.suppliers}
              defaultProcessId={processId}
            />
          )}
        </div>
      )}
    </Screen>
  );
}

async function ContractFormContent({ searchParams }: { searchParams: Promise<{ processId?: string }> }) {
  const { processId } = await searchParams;
  return <Content processId={processId} />;
}

export default function NewContractPage({ searchParams }: { searchParams: Promise<{ processId?: string }> }) {
  return (
    <>
      <PageHeader eyebrow="Acompanhamento · Contratos" backHref="/contratos" backLabel="Todos os contratos" title="Novo contrato" description="Com um processo na mão, o contrato já nasce com objeto, vigência, materiais e atas. Sem processo, o formulário continua livre." />
      <Suspense fallback={<LoadingState title="Carregando formulário do contrato…" />}>
        <ContractFormContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
