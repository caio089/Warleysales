import type { AuditRecorder } from "@/modules/audit/service";
import type { DocumentRepository } from "@/modules/documents/repository";
import { isVisibleAttachment, type Attachment } from "@/modules/documents/schemas";
import { guard } from "@/shared/lib/authz/guard";
import { can, readableCouncilIds, type Actor } from "@/shared/lib/authz/policy";
import { fail, ok, type Result } from "@/shared/lib/result";
import { internalError, parseInput, type RuntimeDeps } from "@/shared/lib/service-support";
import { calculateProgress, type DocumentalProgress, type ProcessAttachment } from "./domain/progress";
import { changeProcessStatus } from "./domain/process-status";
import { formatProcessNumber, parseProcessNumber } from "./domain/process-number";
import type { ProcessRepository } from "./repository";
import { changeProcessStatusSchema, classifyProcessSchema, createProcessSchema, publicSessionDateSchema, registerClosingSchema, type AdministrativeProcess } from "./schemas";

/** Visão de leitura: processo + progresso derivado (nunca editável, R3). */
export interface ProcessView {
  process: AdministrativeProcess;
  progress: DocumentalProgress;
  /** Percentual exibido; usa snapshot após limpeza (R7). */
  displayPercent: number;
  completion: "completa" | "pendente";
}

export class ProcessService {
  constructor(
    private readonly processes: ProcessRepository,
    private readonly documents: DocumentRepository,
    private readonly audit: AuditRecorder,
    private readonly runtime: RuntimeDeps,
  ) {}

  async getNextNumber(councilId: string, year?: number): Promise<string> {
    const targetYear = year ?? this.runtime.now().getFullYear();
    const seq = await this.processes.nextSequence(councilId, targetYear);
    return formatProcessNumber(seq, targetYear);
  }

  create(actor: Actor, input: unknown): Promise<Result<AdministrativeProcess>> {
    return this.createWithPermission(actor, input, "process.create");
  }

  async createForRequest(
    actor: Actor,
    councilId: string,
    title: string,
    year: number,
    estimatedValue?: number | null,
  ): Promise<Result<AdministrativeProcess>> {
    const number = await this.getNextNumber(councilId, year);
    return this.createWithPermission(actor, {
      councilId,
      title,
      number,
      ...(estimatedValue != null ? { estimatedValue } : {}),
    }, "request.create");
  }

  private async createWithPermission(actor: Actor, input: unknown, permission: "process.create" | "request.create"): Promise<Result<AdministrativeProcess>> {
    const parsed = parseInput(createProcessSchema, input);
    if (!parsed.ok) return parsed;
    const { councilId, number, title, responsibleId, processType, estimatedValue } = parsed.data;

    const allowed = await guard(this.audit, actor, permission, councilId, "administrative_process");
    if (!allowed.ok) return allowed;

    const parsedNumber = parseProcessNumber(number);
    if (!parsedNumber.ok) return parsedNumber;

    try {
      const saved = await this.processes.insert({
        id: this.runtime.newId(),
        councilId,
        sequence: parsedNumber.data.sequence,
        year: parsedNumber.data.year,
        number: formatProcessNumber(parsedNumber.data.sequence, parsedNumber.data.year),
        title,
        responsibleId: responsibleId ?? null,
        processType: processType || null,
        status: "em_andamento",
        documentalCompletedAt: null,
        snapshot: null,
        closingReportRegistered: false,
        estimatedValue: estimatedValue ?? null,
        createdBy: actor.userId,
        createdAt: this.runtime.now(),
      });
      if (!saved.ok) return saved;
      await this.audit.record({ actorId: actor.userId, action: "process.create", entity: "administrative_process", entityId: saved.data.id, councilId, result: "success", details: { number, responsibleId: responsibleId ?? null, processType: processType || null } });
      return saved;
    } catch {
      return internalError();
    }
  }

  async classify(actor: Actor, input: unknown): Promise<Result<AdministrativeProcess>> {
    const parsed = parseInput(classifyProcessSchema, input);
    if (!parsed.ok) return parsed;
    const process = await this.processes.findById(parsed.data.processId);
    if (!process) return fail("NOT_FOUND", "Processo não encontrado.");
    const allowed = await guard(this.audit, actor, "process.create", process.councilId, "administrative_process", process.id);
    if (!allowed.ok) return allowed;
    const changes = { responsibleId: parsed.data.responsibleId, processType: parsed.data.processType || null };
    const updated = await this.processes.update(process.id, changes);
    if (!updated) return fail("NOT_FOUND", "Processo não encontrado.");
    await this.audit.record({ actorId: actor.userId, action: "process.update", entity: "administrative_process", entityId: process.id, councilId: process.councilId, result: "success", details: { responsibleId: { from: process.responsibleId ?? null, to: changes.responsibleId }, processType: { from: process.processType ?? null, to: changes.processType } } });
    return ok(updated);
  }

  async setPublicSessionDate(actor: Actor, input: unknown): Promise<Result<AdministrativeProcess>> {
    const parsed = parseInput(publicSessionDateSchema, input);
    if (!parsed.ok) return parsed;
    const { processId, publicSessionDate } = parsed.data;
    const process = await this.processes.findById(processId);
    if (!process) return fail("NOT_FOUND", "Processo não encontrado.");
    const allowed = await guard(this.audit, actor, "process.create", process.councilId, "administrative_process", process.id);
    if (!allowed.ok) return allowed;
    const saved = await this.processes.update(process.id, { publicSessionDate });
    if (!saved) return fail("NOT_FOUND", "Processo não encontrado.");
    await this.audit.record({
      actorId: actor.userId, action: "process.public_session_date", entity: "administrative_process",
      entityId: process.id, councilId: process.councilId, result: "success",
      details: { publicSessionDate: { from: process.publicSessionDate ?? null, to: publicSessionDate } },
    });
    return ok(saved);
  }

  async get(actor: Actor, processId: string): Promise<Result<ProcessView>> {
    const result = await this.readWithAttachments(actor, processId);
    return result.ok ? ok(this.viewFrom(result.data.process, result.data.attachments)) : result;
  }

  async getDetail(actor: Actor, processId: string): Promise<Result<{ view: ProcessView; documents: Attachment[] }>> {
    const result = await this.readWithAttachments(actor, processId);
    if (!result.ok) return result;
    const { process, attachments } = result.data;
    return ok({ view: this.viewFrom(process, attachments), documents: attachments.filter(isVisibleAttachment) });
  }

  private async readWithAttachments(actor: Actor, processId: string) {
    const process = await this.processes.findById(processId);
    if (!process) return fail("NOT_FOUND", "Processo não encontrado.");
    // Sem permissão de leitura, não revelamos a existência do processo.
    if (!can(actor, "council.read", process.councilId)) return fail("NOT_FOUND", "Processo não encontrado.");
    return ok({ process, attachments: await this.documents.listByProcess(processId) });
  }

  async list(actor: Actor): Promise<Result<ProcessView[]>> {
    const scope = readableCouncilIds(actor);
    if (scope !== "all" && scope.length === 0) return ok([]);
    const rows = await this.processes.listByCouncils(scope);
    // Uma (ou poucas) consultas de anexos em lote — o N+1 por processo estourava o timeout da Vercel.
    const attachments = await this.documents.listProgressAttachments(rows.map((p) => p.id));
    const byProcess = new Map<string, typeof attachments>();
    for (const attachment of attachments) {
      const bucket = byProcess.get(attachment.processId);
      if (bucket) bucket.push(attachment);
      else byProcess.set(attachment.processId, [attachment]);
    }
    return ok(rows.map((process) => this.viewFrom(process, byProcess.get(process.id) ?? [])));
  }

  /** Alteração da situação administrativa (independe da completude documental, R4). */
  async changeStatus(actor: Actor, input: unknown): Promise<Result<AdministrativeProcess>> {
    const parsed = parseInput(changeProcessStatusSchema, input);
    if (!parsed.ok) return parsed;
    const process = await this.processes.findById(parsed.data.processId);
    if (!process) return fail("NOT_FOUND", "Processo não encontrado.");

    const allowed = await guard(this.audit, actor, "process.create", process.councilId, "administrative_process", process.id);
    if (!allowed.ok) return allowed;

    const transition = changeProcessStatus(process.status, parsed.data.status);
    if (!transition.ok) return transition;

    const updated = await this.processes.update(process.id, { status: parsed.data.status });
    if (!updated) return fail("NOT_FOUND", "Processo não encontrado.");
    await this.audit.record({ actorId: actor.userId, action: "process.status_change", entity: "administrative_process", entityId: process.id, councilId: process.councilId, result: "success", details: { from: process.status, to: parsed.data.status } });
    return ok(updated);
  }

  /** Registra o relatório de encerramento, pré-requisito da limpeza (R6). */
  async registerClosingReport(actor: Actor, input: unknown): Promise<Result<AdministrativeProcess>> {
    const raw = typeof input === "string" ? { processId: input } : input;
    const parsed = parseInput(registerClosingSchema, raw);
    if (!parsed.ok) return parsed;
    const { processId, closingJustification } = parsed.data;

    const process = await this.processes.findById(processId);
    if (!process) return fail("NOT_FOUND", "Processo não encontrado.");
    const allowed = await guard(this.audit, actor, "retention.manage", process.councilId, "administrative_process", processId);
    if (!allowed.ok) return allowed;

    const attachments = await this.documents.listByProcess(processId);
    const progress = calculateProgress(attachments, Object.keys(process.documentExceptions ?? {}));

    if (!progress.isComplete) {
      const justification = closingJustification?.trim();
      if (!justification) {
        return fail("VALIDATION", "Justificativa obrigatória para processos com documentação incompleta", {
          closingJustification: ["Justificativa obrigatória para processos com documentação incompleta"],
        });
      }
      if (justification.length < 20) {
        return fail("VALIDATION", "A justificativa deve ter no mínimo 20 caracteres.", {
          closingJustification: ["A justificativa deve ter no mínimo 20 caracteres."],
        });
      }

      const updated = await this.processes.update(processId, {
        closingReportRegistered: true,
        closingJustification: justification,
      });
      await this.audit.record({
        actorId: actor.userId,
        action: "process.close_incomplete",
        entity: "administrative_process",
        entityId: processId,
        councilId: process.councilId,
        result: "success",
        details: {
          justification,
          missingTypes: progress.missingTypes,
          percent: progress.percent,
        },
      });
      return ok(updated!);
    }

    const updated = await this.processes.update(processId, { closingReportRegistered: true });
    await this.audit.record({
      actorId: actor.userId,
      action: "process.closing_report",
      entity: "administrative_process",
      entityId: processId,
      councilId: process.councilId,
      result: "success",
      details: {},
    });
    return ok(updated!);
  }

  registerClosing(actor: Actor, input: unknown) {
    return this.registerClosingReport(actor, input);
  }

  private viewFrom(process: AdministrativeProcess, attachments: readonly ProcessAttachment[]): ProcessView {
    const progress = calculateProgress(attachments, Object.keys(process.documentExceptions ?? {}));
    return {
      process,
      progress,
      displayPercent: Math.max(progress.percent, process.snapshot?.percent ?? 0),
      completion: process.documentalCompletedAt ? "completa" : "pendente",
    };
  }
}
