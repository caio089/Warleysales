import { describe, expect, it } from "vitest";
import { resolveProcessNextStep, resolveRequestNextStep, type ProcessFlowInput, type RequestFlowInput } from "./flow-next-step";

const BASE_PROCESS: ProcessFlowInput = {
  processId: "proc-1",
  councilId: "council-1",
  processStatus: "em_andamento",
  requestId: "req-1",
  requestStatus: "aprovada",
  contractingMode: "registro_precos",
  validDocumentTypesCount: 7,
  totalDocumentTypesCount: 7,
  documentalComplete: true,
  publicSessionDate: "2026-12-15",
  linkedAtasCount: 1,
  linkedContractsCount: 1,
  formalizationStatus: null,
  totalRequested: 100,
  totalReceived: 0,
  isWarley: false,
};

describe("resolveProcessNextStep", () => {
  it("guia para Aprovações quando a solicitação ainda não foi aprovada", () => {
    const step = resolveProcessNextStep({ ...BASE_PROCESS, requestStatus: "enviada", isWarley: true });
    expect(step.primaryAction?.tab).toBe("aprovacoes");
    expect(step.title).toContain("Decida a aprovação");
  });

  it("pede definição do modo de contratação quando ainda está nulo", () => {
    const step = resolveProcessNextStep({ ...BASE_PROCESS, contractingMode: null, documentalComplete: false, validDocumentTypesCount: 3 });
    expect(step.primaryAction?.tab).toBe("documentos");
    expect(step.title).toContain("registro de preços");
  });

  it("sugere registrar data da sessão pública quando documentação está completa mas sem pregão nem instrumentos", () => {
    const step = resolveProcessNextStep({
      ...BASE_PROCESS,
      publicSessionDate: null,
      linkedAtasCount: 0,
      linkedContractsCount: 0,
    });
    expect(step.primaryAction?.tab).toBe("documentos");
    expect(step.secondaryAction?.tab).toBe("contratacao");
    expect(step.title).toContain("sessão pública");
  });

  it("em processo somente contrato não exige ata e pede direto o contrato", () => {
    const step = resolveProcessNextStep({
      ...BASE_PROCESS,
      contractingMode: "contrato",
      linkedAtasCount: 0,
      linkedContractsCount: 0,
    });
    expect(step.primaryAction?.tab).toBe("contratacao");
    expect(step.title).toContain("Contrato Administrativo");
    expect(step.description).toContain("somente contrato");
  });

  it("em processo somente contrato com contrato vinculado avança direto para formalização", () => {
    const step = resolveProcessNextStep({
      ...BASE_PROCESS,
      contractingMode: "contrato",
      linkedAtasCount: 0,
      linkedContractsCount: 1,
      formalizationStatus: null,
      isWarley: true,
    });
    expect(step.primaryAction?.tab).toBe("contratacao");
    expect(step.title).toContain("Grave a economia e libere o estoque");
  });

  it("após homologação com itens pendentes de entrega leva direto ao recebimento no estoque", () => {
    const step = resolveProcessNextStep({
      ...BASE_PROCESS,
      formalizationStatus: "homologado",
      totalRequested: 100,
      totalReceived: 20,
    });
    expect(step.tone).toBe("success");
    expect(step.primaryAction?.href).toBe("/solicitacoes/req-1#recebimento");
    expect(step.secondaryAction?.href).toBe("/estoque");
  });

  it("inclui link para o calendário no dia exato da sessão pública", () => {
    const step = resolveProcessNextStep({ ...BASE_PROCESS, linkedContractsCount: 0 });
    expect(step.secondaryAction?.href).toBe("/calendario?dia=2026-12-15&orgao=council-1");
  });
});

const BASE_REQUEST: RequestFlowInput = {
  requestId: "req-1",
  councilId: "council-1",
  status: "aprovada",
  canDecide: false,
  canCreate: true,
  canReceive: true,
  linkedProcess: {
    id: "proc-1",
    number: "001/2026",
    contractingMode: "registro_precos",
    documentalComplete: true,
    validTypesCount: 7,
    totalTypesCount: 7,
    publicSessionDate: "2026-12-15",
    linkedAtasCount: 1,
    linkedContractsCount: 1,
    formalizationStatus: "homologado",
  },
  hasReceivableContracts: true,
  receiveBlockerMessage: null,
};

describe("resolveRequestNextStep", () => {
  it("aponta para o formulário de recebimento quando contrato está liberado", () => {
    const step = resolveRequestNextStep(BASE_REQUEST);
    expect(step.tone).toBe("success");
    expect(step.primaryAction?.href).toBe("#recebimento");
    expect(step.secondaryAction?.href).toBe("/estoque");
  });

  it("expõe o motivo exato do bloqueio quando ainda falta contrato para receber", () => {
    const step = resolveRequestNextStep({
      ...BASE_REQUEST,
      linkedProcess: { ...BASE_REQUEST.linkedProcess!, linkedContractsCount: 0 },
      hasReceivableContracts: false,
      receiveBlockerMessage: "Cadastre o contrato vinculado ao processo antes de liberar entrada no estoque.",
    });
    expect(step.tone).toBe("warning");
    expect(step.description).toContain("Cadastre o contrato vinculado ao processo");
    expect(step.primaryAction?.href).toBe("/processos/proc-1?aba=contratacao");
  });

  it("leva à documentação do processo quando faltam documentos obrigatórios", () => {
    const step = resolveRequestNextStep({
      ...BASE_REQUEST,
      linkedProcess: { ...BASE_REQUEST.linkedProcess!, documentalComplete: false, validTypesCount: 4 },
      hasReceivableContracts: false,
      receiveBlockerMessage: null,
    });
    expect(step.primaryAction?.href).toBe("/processos/proc-1?aba=documentos");
    expect(step.title).toContain("faltam 3");
  });

  it("quando atendida leva para o estoque e processo", () => {
    const step = resolveRequestNextStep({ ...BASE_REQUEST, status: "atendida" });
    expect(step.tone).toBe("success");
    expect(step.primaryAction?.href).toBe("/estoque");
    expect(step.secondaryAction?.href).toBe("/processos/proc-1");
  });
});
