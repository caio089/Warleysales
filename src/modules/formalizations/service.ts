import type { AuditRecorder } from "@/modules/audit/service";
import type { AtaRepository } from "@/modules/atas/repository";
import type { InventoryService } from "@/modules/inventory/service";
import { sumPriceResearchLines } from "@/modules/processes/price-research";
import type { ProcessService } from "@/modules/processes/service";
import type { PurchaseRequestRepository } from "@/modules/purchases/repository";
import { guard } from "@/shared/lib/authz/guard";
import { can, readableCouncilIds, type Actor } from "@/shared/lib/authz/policy";
import { fail, ok, type Result } from "@/shared/lib/result";
import { parseInput, type RuntimeDeps } from "@/shared/lib/service-support";
import {
  calculateSavings,
  homologateFormalizationSchema,
  rejectFormalizationSchema,
  submitFormalizationSchema,
  type ProcessFormalization,
} from "./domain/formalization";
import type { FormalizationRepository } from "./repository";

export interface SavingsSummary {
  totalEstimated: number;
  totalContracted: number;
  totalSavings: number;
  averageSavingsPercent: number;
  count: number;
}

export class FormalizationService {
  constructor(
    private readonly repository: FormalizationRepository,
    private readonly processes: ProcessService,
    private readonly inventory: InventoryService,
    private readonly audit: AuditRecorder,
    private readonly runtime: RuntimeDeps,
    private readonly purchases?: PurchaseRequestRepository,
    private readonly atas?: AtaRepository,
  ) {}

  /**
   * Submete a formalização contratual de um processo administrativo.
   * Exige 100% dos documentos obrigatórios anexados e calculada economia em relação ao valor estimado.
   */
  async submit(actor: Actor, input: unknown): Promise<Result<ProcessFormalization>> {
    const parsed = parseInput(submitFormalizationSchema, input);
    if (!parsed.ok) return parsed;
    const data = parsed.data;

    const allowed = await guard(
      this.audit,
      actor,
      "formalization.submit",
      data.councilId,
      "process_formalization",
      data.processId,
    );
    if (!allowed.ok) return allowed;

    const processView = await this.processes.get(actor, data.processId);
    if (!processView.ok) return processView;

    if (processView.data.process.councilId !== data.councilId) {
      return fail("VALIDATION", "O conselho informado não coincide com o conselho do processo.");
    }

    if (data.exceptionalReleaseReason && !actor.isCentralAdmin) {
      return fail("FORBIDDEN", "A liberação excepcional é exclusiva da administração central.");
    }

    if (!processView.data.progress.isComplete && !data.exceptionalReleaseReason) {
      return fail(
        "VALIDATION",
        "O processo deve possuir 100% dos documentos obrigatórios para formalização.",
      );
    }

    const existing = await this.repository.findByProcessId(data.processId);
    if (existing) {
      return fail("CONFLICT", "Já existe formalização cadastrada para este processo.");
    }

    const auctionDate = data.auctionDate ?? null;
    const instrumentNumber = data.instrumentNumber?.trim()
      || (auctionDate ? `Pregão ${auctionDate.slice(8, 10)}/${auctionDate.slice(5, 7)}/${auctionDate.slice(0, 4)}` : "");
    if (!instrumentNumber) {
      return fail("VALIDATION", "Informe a data do pregão.");
    }

    const items = data.items ?? [];
    if (data.exceptionalReleaseReason) {
      const request = data.requestId && this.purchases
        ? await this.purchases.findById(data.requestId)
        : null;
      const requestedMaterials = new Map(request?.items.map((item) => [item.materialId, item.quantity]));
      const submittedMaterials = new Set(items.map((item) => item.materialId));
      if (!request || request.councilId !== data.councilId || request.processId !== data.processId ||
        items.length === 0 || submittedMaterials.size !== items.length ||
        submittedMaterials.size !== requestedMaterials.size ||
        requestedMaterials.size !== request.items.length ||
        items.some((item) => requestedMaterials.get(item.materialId) !== item.quantity)) {
        return fail("VALIDATION", "A liberação excepcional usa as quantidades já bloqueadas da solicitação vinculada.");
      }
    }
    if (!data.exceptionalReleaseReason && items.length > 0) {
      const applied = await this.applyContractedQuantities(data.councilId, data.requestId ?? null, data.processId, items);
      if (!applied.ok) return applied;
    }

    const contractedQuantity = data.contractedQuantity
      ?? (items.length > 0 ? items.reduce((total, item) => total + item.quantity, 0) : null);
    const { savingsValue, savingsPercent } = calculateSavings(data.estimatedValue, data.contractedValue);

    const formalization: ProcessFormalization = {
      id: this.runtime.newId(),
      processId: data.processId,
      requestId: data.requestId ?? null,
      councilId: data.councilId,
      supplierId: data.supplierId,
      instrumentType: data.instrumentType ?? "ata",
      instrumentNumber,
      estimatedValue: data.estimatedValue,
      contractedValue: data.contractedValue,
      savingsValue,
      savingsPercent,
      auctionDate,
      contractedQuantity,
      status: "aguardando_homologacao",
      homologatedBy: null,
      homologatedAt: null,
      homologationNote: data.exceptionalReleaseReason ?? null,
      createdBy: actor.userId,
      createdAt: this.runtime.now(),
    };

    const saved = await this.repository.insert(formalization);

    await this.audit.record({
      actorId: actor.userId,
      action: "formalization.submit",
      entity: "process_formalization",
      entityId: saved.id,
      councilId: data.councilId,
      result: "success",
      details: {
        processId: data.processId,
        supplierId: data.supplierId,
        estimatedValue: data.estimatedValue,
        contractedValue: data.contractedValue,
        savingsValue,
        savingsPercent,
        exceptionalReleaseReason: data.exceptionalReleaseReason,
        evidenceId: data.evidenceId,
      },
    });

    return ok(saved);
  }

  /**
   * Homologação exclusiva de Warley (Administrador Central).
   * Converte o estoque bloqueado em saldo físico (Pronto para Uso) e atualiza status para 'homologado'.
   */
  async homologate(actor: Actor, input: unknown): Promise<Result<ProcessFormalization>> {
    const parsed = parseInput(homologateFormalizationSchema, input);
    if (!parsed.ok) return parsed;
    const data = parsed.data;

    const formalization = await this.repository.findByProcessId(data.processId);
    if (!formalization) {
      return fail("NOT_FOUND", "Formalização não encontrada para este processo.");
    }

    const allowed = await guard(
      this.audit,
      actor,
      "formalization.homologate",
      formalization.councilId,
      "process_formalization",
      formalization.id,
    );
    if (!allowed.ok) return allowed;

    if (formalization.status !== "aguardando_homologacao") {
      return fail("INVALID_STATE", `Formalização já está com status '${formalization.status}'.`);
    }

    // Identificar itens para liberação de estoque
    let items: { materialId: string; quantity: number }[] = [];
    if (data.items && data.items.length > 0) {
      items = data.items;
    } else if (formalization.requestId && this.purchases) {
      const req = await this.purchases.findById(formalization.requestId);
      if (req?.items) {
        items = req.items.map((i) => ({ materialId: i.materialId, quantity: i.quantity }));
      }
    } else if (this.purchases) {
      const reqs = await this.purchases.listByCouncils([formalization.councilId]);
      const matched = reqs.find((r) => r.processId === formalization.processId);
      if (matched?.items) {
        items = matched.items.map((i) => ({ materialId: i.materialId, quantity: i.quantity }));
      }
    }

    if (items.length > 0) {
      const released = await this.inventory.releaseBlockedStock(
        formalization.councilId,
        items,
        formalization.id,
        Boolean(formalization.homologationNote),
      );
      if (!released.ok) return released;
    }

    const updated = await this.repository.update(formalization.id, {
      status: "homologado",
      homologatedBy: actor.userId,
      homologatedAt: this.runtime.now(),
      homologationNote: formalization.homologationNote ?? data.note ?? null,
    });

    await this.audit.record({
      actorId: actor.userId,
      action: "formalization.homologate",
      entity: "process_formalization",
      entityId: formalization.id,
      councilId: formalization.councilId,
      result: "success",
      details: {
        processId: formalization.processId,
        homologatedBy: actor.userId,
        itemsReleased: items.length,
        note: updated.homologationNote,
      },
    });

    return ok(updated);
  }

  /** Corrige a quantidade bloqueada e a solicitação antes de gravar a economia. */
  private async applyContractedQuantities(
    councilId: string,
    requestId: string | null,
    processId: string,
    items: { materialId: string; quantity: number }[],
  ): Promise<Result<void>> {
    const aligned = await this.inventory.alignBlocked(councilId, items);
    if (!aligned.ok) return aligned;
    if (!this.purchases) return ok(undefined);

    const request = requestId
      ? await this.purchases.findById(requestId)
      : (await this.purchases.listByCouncils([councilId])).find((item) => item.processId === processId) ?? null;
    if (!request) return ok(undefined);

    await this.purchases.save({
      ...request,
      items: request.items.map((item) => {
        const match = items.find((next) => next.materialId === item.materialId);
        return match ? { ...item, quantity: match.quantity } : item;
      }),
    });
    return ok(undefined);
  }

  /**
   * Rejeição por Warley com justificativa obrigatória.
   */
  async reject(actor: Actor, input: unknown): Promise<Result<ProcessFormalization>> {
    const parsed = parseInput(rejectFormalizationSchema, input);
    if (!parsed.ok) return parsed;
    const data = parsed.data;

    const formalization = await this.repository.findByProcessId(data.processId);
    if (!formalization) {
      return fail("NOT_FOUND", "Formalização não encontrada para este processo.");
    }

    const allowed = await guard(
      this.audit,
      actor,
      "formalization.reject",
      formalization.councilId,
      "process_formalization",
      formalization.id,
    );
    if (!allowed.ok) return allowed;

    if (formalization.status !== "aguardando_homologacao") {
      return fail("INVALID_STATE", `Formalização já está com status '${formalization.status}'.`);
    }

    const updated = await this.repository.update(formalization.id, {
      status: "rejeitada",
      homologatedBy: actor.userId,
      homologatedAt: this.runtime.now(),
      homologationNote: data.note,
    });

    await this.audit.record({
      actorId: actor.userId,
      action: "formalization.reject",
      entity: "process_formalization",
      entityId: formalization.id,
      councilId: formalization.councilId,
      result: "success",
      details: {
        processId: formalization.processId,
        reason: data.note,
      },
    });

    return ok(updated);
  }

  /**
   * Consulta a formalização de um processo respeitando o isolamento do conselho.
   */
  async getByProcess(actor: Actor, processId: string): Promise<Result<ProcessFormalization | null>> {
    const formalization = await this.repository.findByProcessId(processId);
    if (!formalization) return ok(null);

    if (!can(actor, "council.read", formalization.councilId)) {
      return fail("NOT_FOUND", "Formalização não encontrada.");
    }

    return ok(formalization);
  }

  /**
   * Fila de formalizações pendentes de homologação para Warley.
   */
  async listPending(actor: Actor): Promise<Result<ProcessFormalization[]>> {
    if (!actor.isCentralAdmin && actor.memberships.length === 0) {
      return fail("FORBIDDEN", "Sem acesso.");
    }

    const scope = readableCouncilIds(actor);
    if (scope !== "all" && scope.length === 0) return ok([]);

    const list = await this.repository.listByCouncils(scope, { status: "aguardando_homologacao" });
    return ok(list);
  }

  /**
   * Consolida a economia gerada (KPI de economia acumulada).
   */
  async getSavingsSummary(actor: Actor, councilId?: string): Promise<Result<SavingsSummary>> {
    if (councilId && !can(actor, "council.read", councilId)) {
      return fail("FORBIDDEN", "Sem acesso a este conselho.");
    }

    const scope = councilId ? [councilId] : readableCouncilIds(actor);
    if (scope !== "all" && scope.length === 0) {
      return ok({
        totalEstimated: 0,
        totalContracted: 0,
        totalSavings: 0,
        averageSavingsPercent: 0,
        count: 0,
      });
    }

    const formalizations = await this.repository.listByCouncils(scope);
    const list = formalizations.filter((item) => item.status === "homologado");

    let totalEstimated = 0;
    let totalContracted = 0;
    let totalSavings = 0;

    for (const item of list) {
      totalEstimated += item.estimatedValue;
      totalContracted += item.contractedValue;
      totalSavings += calculateSavings(item.estimatedValue, item.contractedValue).savingsValue;
    }

    let count = list.length;
    if (this.atas) {
      const processesResult = await this.processes.list(actor);
      if (!processesResult.ok) return processesResult;

      const processScope = processesResult.data.filter(({ process }) =>
        !councilId || process.councilId === councilId,
      );
      const processById = new Map(processScope.map(({ process }) => [process.id, process]));
      const formalizedProcessIds = new Set(formalizations.map((item) => item.processId));
      const contractedByProcess = new Map<string, number>();
      const atas = await this.atas.listByCouncils(scope);

      for (const ata of atas) {
        if (ata.status !== "vigente" || !ata.processId || formalizedProcessIds.has(ata.processId)) continue;
        if (!processById.has(ata.processId)) continue;
        const ataTotal = ata.items.reduce(
          (total, item) => total + item.registeredQuantity * item.unitPrice,
          0,
        );
        contractedByProcess.set(
          ata.processId,
          (contractedByProcess.get(ata.processId) ?? 0) + ataTotal,
        );
      }

      for (const [processId, contractedValue] of contractedByProcess) {
        const process = processById.get(processId);
        if (!process || contractedValue <= 0) continue;
        const estimatedValue = process.priceResearchLines?.length
          ? sumPriceResearchLines(process.priceResearchLines)
          : Number(process.estimatedValue ?? 0);
        if (estimatedValue <= 0) continue;
        totalEstimated += estimatedValue;
        totalContracted += contractedValue;
        totalSavings += calculateSavings(estimatedValue, contractedValue).savingsValue;
        count += 1;
      }
    }

    totalEstimated = Math.round(totalEstimated * 100) / 100;
    totalContracted = Math.round(totalContracted * 100) / 100;
    totalSavings = Math.round(totalSavings * 100) / 100;
    const averageSavingsPercent =
      totalEstimated > 0 ? Math.round(((totalSavings / totalEstimated) * 100) * 100) / 100 : 0;

    return ok({
      totalEstimated,
      totalContracted,
      totalSavings,
      averageSavingsPercent,
      count,
    });
  }

  /**
   * Lista formalizações homologadas (histórico de contratações e economia) respeitando permissões.
   */
  async listHomologated(actor: Actor, councilId?: string): Promise<Result<ProcessFormalization[]>> {
    if (councilId && !can(actor, "council.read", councilId)) {
      return fail("FORBIDDEN", "Sem acesso a este conselho.");
    }

    const scope = councilId ? [councilId] : readableCouncilIds(actor);
    if (scope !== "all" && scope.length === 0) {
      return ok([]);
    }

    const list = await this.repository.listByCouncils(scope, { status: "homologado" });
    return ok(list);
  }
}
