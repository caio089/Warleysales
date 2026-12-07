"use server";

import { revalidatePath } from "next/cache";
import type { Services } from "@/server/container";
import { runAction } from "@/server/action-runner";
import { needsAta } from "@/modules/processes/contracting-mode";
import { can, type Actor } from "@/shared/lib/authz/policy";
import { parseCurrencyInput } from "@/shared/lib/money-input";
import { fail, ok, type Result } from "@/shared/lib/result";
import type { ActionState } from "@/shared/ui/forms/action-state";

const INSTRUMENTS_REQUIRED =
  "Crie ou anexe primeiro a ata e depois o contrato deste processo antes de concluir a contratação.";
const CONTRACT_REQUIRED =
  "Crie ou anexe o contrato deste processo antes de concluir a contratação.";

/**
 * Confere os instrumentos obrigatórios conforme o modo do processo:
 * registro de preços exige ata + contrato; somente contrato exige apenas contrato.
 */
async function assertInstrumentsLinked(
  services: Services,
  actor: Actor,
  processId: string,
): Promise<Result<true>> {
  let requireAta = true;
  let scope: { id: string; councilId: string } | undefined;
  if (services.processes?.get) {
    const processView = await services.processes.get(actor, processId);
    if (!processView.ok) return processView;
    requireAta = needsAta(processView.data.process.contractingMode);
    scope = { id: processId, councilId: processView.data.process.councilId };
  }
  const [atas, contracts] = await Promise.all([
    requireAta ? services.atas.list(actor, scope) : Promise.resolve(ok([])),
    services.contracts.list(actor, scope),
  ]);
  if (!atas.ok) return atas;
  if (!contracts.ok) return contracts;
  const hasAta = atas.data.some((item) => item.ata.processId === processId);
  const hasContract = contracts.data.some((item) => item.contract.processId === processId);
  if (!hasContract || (requireAta && !hasAta)) {
    return fail("VALIDATION", requireAta ? INSTRUMENTS_REQUIRED : CONTRACT_REQUIRED);
  }
  return ok(true);
}

function parseMoney(value: FormDataEntryValue | null): number {
  if (!value) return 0;
  const parsed = parseCurrencyInput(String(value));
  if (parsed == null || parsed === "") return 0;
  const amount = Number(parsed);
  return Number.isFinite(amount) ? amount : 0;
}

export async function submitFormalizationFormAction(
  previousOrFormData?: ActionState | FormData,
  maybeFormData?: FormData,
): Promise<ActionState> {
  const formData =
    maybeFormData instanceof FormData
      ? maybeFormData
      : previousOrFormData instanceof FormData
        ? previousOrFormData
        : new FormData();

  const processId = String(formData.get("processId") ?? "");
  const councilId = String(formData.get("councilId") ?? "");
  const supplierName = String(formData.get("supplierName") ?? "").trim();
  const exceptional = formData.get("exceptionalRelease") === "true";
  const reason = String(formData.get("exceptionalReleaseReason") ?? "").trim();
  const evidenceId = String(formData.get("evidenceId") ?? "").trim();
  const supplierIdField = String(formData.get("supplierId") ?? "").trim();
  const auctionDate = String(formData.get("auctionDate") ?? "").trim();
  const instrumentType = String(formData.get("instrumentType") ?? "").trim() || "ata";
  const instrumentNumber = String(formData.get("instrumentNumber") ?? "").trim();
  const requestIdRaw = formData.get("requestId");
  const requestId =
    requestIdRaw && String(requestIdRaw).trim() !== "" ? String(requestIdRaw).trim() : null;

  const estimatedValue = parseMoney(formData.get("estimatedValue"));
  const contractedValue = parseMoney(formData.get("contractedValue"));
  const materialIds = formData.getAll("itemMaterialId").map((value) => String(value));
  const quantities = formData.getAll("itemQuantity").map((value) => Number(String(value).replace(",", ".")));
  const items = materialIds
    .map((materialId, index) => ({ materialId, quantity: quantities[index] ?? 0 }))
    .filter((item) => item.materialId);
  const loneQuantity = items.length === 0 ? quantities[0] : undefined;
  const contractedQuantity = items.length > 0
    ? items.reduce((total, item) => total + item.quantity, 0)
    : loneQuantity;

  const result = await runAction(
    async ({ services, actor }) => {
      if (exceptional) {
        if (!actor.isCentralAdmin) return fail("FORBIDDEN", "A liberação excepcional é exclusiva da administração central.");
        if (!reason || reason.length > 850) return fail("VALIDATION", "Informe uma justificativa de até 850 caracteres.");
        if (evidenceId) {
          const documents = await services.documents.listByProcess(actor, processId);
          if (!documents.ok) return documents;
          if (!documents.data.some((document) => document.id === evidenceId && document.linkStatus === "active")) {
            return fail("VALIDATION", "Selecione um anexo confirmado do processo.");
          }
        }
      } else {
        const instruments = await assertInstrumentsLinked(services, actor, processId);
        if (!instruments.ok) return instruments;
      }
      if (auctionDate && !/^\d{4}-\d{2}-\d{2}$/.test(auctionDate)) {
        return fail("VALIDATION", "Informe a data do pregão.");
      }
      if (items.some((item) => !Number.isFinite(item.quantity) || item.quantity <= 0)) {
        return fail("VALIDATION", "Informe a quantidade contratada.");
      }
      if (loneQuantity !== undefined && (!Number.isFinite(loneQuantity) || loneQuantity <= 0)) {
        return fail("VALIDATION", "Informe a quantidade contratada.");
      }
      if (exceptional && items.length === 0) {
        return fail("VALIDATION", "Vincule uma solicitação com materiais a este processo para liberar o estoque.");
      }

      let supplierId = supplierIdField;
      if (!supplierId) {
        const supplier = await services.suppliers.ensureByName(actor, supplierName);
        if (!supplier.ok) return supplier;
        supplierId = supplier.data.id;
      }

      const submitted = await services.formalizations.submit(actor, {
        processId,
        councilId,
        supplierId,
        instrumentType,
        instrumentNumber: instrumentNumber || undefined,
        auctionDate: auctionDate || undefined,
        contractedQuantity,
        items: items.length > 0 ? items : undefined,
        estimatedValue,
        contractedValue,
        requestId,
        exceptionalReleaseReason: exceptional ? reason : undefined,
        evidenceId: exceptional && evidenceId ? evidenceId : undefined,
      });
      if (!submitted.ok) return submitted;

      // Integração sistêmica: reflete a data do pregão na sessão pública do processo/calendário se ainda estiver vazia.
      if (auctionDate && services.processes?.get && services.processes?.setPublicSessionDate) {
        const proc = await services.processes.get(actor, processId);
        if (proc.ok && !proc.data.process.publicSessionDate && can(actor, "process.create", proc.data.process.councilId)) {
          await services.processes.setPublicSessionDate(actor, { processId, publicSessionDate: auctionDate });
        }
      }

      if (!actor.isCentralAdmin) return submitted;
      return services.formalizations.homologate(actor, {
        processId,
        note: "Liberação após registro do fornecedor, da data do pregão, do valor e da quantidade.",
        items: items.length > 0 ? items : undefined,
      });
    },
    (formalization) =>
      formalization.status === "homologado"
        ? "Economia gravada e estoque liberado. O status passou para disponível."
        : "Formalização registrada. O estoque continua bloqueado até a liberação.",
  );

  if (result.status === "success") {
    revalidatePath(`/processos/${processId}`);
    revalidatePath(`/solicitacoes/processos/${processId}`);
    revalidatePath("/processos");
    revalidatePath("/calendario");
    revalidatePath("/dashboard");
    revalidatePath("/estoque");
    revalidatePath("/meu-conselho");
    if (requestId) revalidatePath(`/solicitacoes/${requestId}`);
  }

  return result.status === "success"
    ? { status: "success", message: result.message }
    : result;
}

export async function homologateFormalizationAction(
  previousOrFormData?: ActionState | FormData,
  maybeFormData?: FormData,
): Promise<ActionState> {
  const formData =
    maybeFormData instanceof FormData
      ? maybeFormData
      : previousOrFormData instanceof FormData
        ? previousOrFormData
        : new FormData();

  const processId = String(formData.get("processId") ?? "");
  const noteRaw = formData.get("note");
  const note = noteRaw && String(noteRaw).trim() !== "" ? String(noteRaw).trim() : undefined;

  const result = await runAction(
    async ({ services, actor }) => {
      const existing = await services.formalizations.getByProcess(actor, processId);
      if (!existing.ok) return existing;
      if (!existing.data?.homologationNote || existing.data.status !== "aguardando_homologacao") {
        const instruments = await assertInstrumentsLinked(services, actor, processId);
        if (!instruments.ok) return instruments;
      }
      return services.formalizations.homologate(actor, {
        processId,
        note,
      });
    },
    "Formalização homologada e estoque liberado com sucesso.",
  );

  if (result.status === "success") {
    revalidatePath(`/processos/${processId}`);
    revalidatePath(`/solicitacoes/processos/${processId}`);
    revalidatePath("/processos");
    revalidatePath("/solicitacoes");
    revalidatePath("/estoque");
    revalidatePath("/dashboard");
    revalidatePath("/meu-conselho");
  }

  return result.status === "success"
    ? { status: "success", message: result.message }
    : result;
}

export async function rejectFormalizationAction(
  previousOrFormData?: ActionState | FormData,
  maybeFormData?: FormData,
): Promise<ActionState> {
  const formData =
    maybeFormData instanceof FormData
      ? maybeFormData
      : previousOrFormData instanceof FormData
        ? previousOrFormData
        : new FormData();

  const processId = String(formData.get("processId") ?? "");
  const note = String(formData.get("note") ?? "");

  const result = await runAction(
    ({ services, actor }) =>
      services.formalizations.reject(actor, {
        processId,
        note,
      }),
    "Formalização rejeitada.",
  );

  if (result.status === "success") {
    revalidatePath(`/processos/${processId}`);
    revalidatePath(`/solicitacoes/processos/${processId}`);
    revalidatePath("/processos");
    revalidatePath("/dashboard");
  }

  return result.status === "success"
    ? { status: "success", message: result.message }
    : result;
}
