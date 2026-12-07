import type { FormalizationStatus } from "@/modules/formalizations/domain/formalization";
import { needsAta, type ProcessContractingMode } from "@/modules/processes/contracting-mode";
import type { ProcessStatus } from "@/modules/processes/domain/process-status";
import type { PurchaseRequestStatus } from "@/modules/purchases/domain/request-status";

export type FlowStepState = "done" | "current" | "pending";

export interface FlowStepIndicator {
  key: string;
  label: string;
  state: FlowStepState;
}

export interface FlowActionLink {
  label: string;
  /** Aba do processo quando a navegação ocorre dentro da mesma página. */
  tab?: "aprovacoes" | "documentos" | "contratacao" | "governanca" | "historico";
  /** Rota direta (ou âncora) quando a ação aponta para outra tela/seção. */
  href?: string;
}

export interface FlowNextStep {
  tone: "info" | "warning" | "success" | "danger";
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: FlowActionLink;
  secondaryAction?: FlowActionLink;
  steps: FlowStepIndicator[];
}

export interface ProcessFlowInput {
  processId: string;
  councilId: string;
  processStatus: ProcessStatus;
  requestId: string | null;
  requestStatus: PurchaseRequestStatus | null;
  contractingMode: ProcessContractingMode | null;
  validDocumentTypesCount: number;
  totalDocumentTypesCount: number;
  documentalComplete: boolean;
  publicSessionDate: string | null;
  linkedAtasCount: number;
  linkedContractsCount: number;
  formalizationStatus: FormalizationStatus | null;
  /** Quantidade total solicitada e já recebida na(s) solicitação(ões) do processo. */
  totalRequested?: number;
  totalReceived?: number;
  isWarley: boolean;
}

function buildSteps(
  currentIndex: number,
  doneOverrides?: Partial<Record<number, boolean>>,
): FlowStepIndicator[] {
  const labels = [
    { key: "solicitacao", label: "Solicitação" },
    { key: "aprovacao", label: "Aprovação" },
    { key: "documentos", label: "Documentos" },
    { key: "pregao", label: "Sessão pública" },
    { key: "instrumentos", label: "Ata / Contrato" },
    { key: "formalizacao", label: "Formalização" },
    { key: "estoque", label: "Estoque" },
  ];
  return labels.map((step, index) => {
    const overrideDone = doneOverrides?.[index];
    if (overrideDone === true) return { ...step, state: "done" };
    if (index < currentIndex) return { ...step, state: "done" };
    if (index === currentIndex) return { ...step, state: "current" };
    return { ...step, state: "pending" };
  });
}

function calendarHref(day: string, councilId: string): string {
  const params = new URLSearchParams({ dia: day, orgao: councilId });
  return `/calendario?${params.toString()}`;
}

/**
 * Determina o próximo passo acionável do processo ponta a ponta:
 * Solicitação → Aprovação → Documentação (7+N) → Sessão pública → Ata/Contrato → Formalização → Estoque.
 */
export function resolveProcessNextStep(input: ProcessFlowInput): FlowNextStep {
  const requireAta = needsAta(input.contractingMode);
  const instrumentsReady =
    (!requireAta || input.linkedAtasCount > 0) && input.linkedContractsCount > 0;
  const hasCalendar = Boolean(input.publicSessionDate);
  const calendarLink: FlowActionLink | undefined = input.publicSessionDate
    ? { label: "Ver sessão no calendário", href: calendarHref(input.publicSessionDate, input.councilId) }
    : undefined;

  if (input.processStatus === "cancelado" || input.processStatus === "arquivado") {
    return {
      tone: "warning",
      eyebrow: "Processo encerrado",
      title: input.processStatus === "cancelado" ? "Processo cancelado" : "Processo arquivado",
      description: "Consulte o histórico ou a aba Governança para verificar registros e encerramento.",
      primaryAction: { label: "Ver histórico", tab: "historico" },
      steps: buildSteps(7),
    };
  }

  // Etapa 1/2: Aprovação da solicitação vinculada
  if (input.requestStatus && ["rascunho", "enviada", "em_analise", "aguardando_correcao"].includes(input.requestStatus)) {
    const waitingCorrection = input.requestStatus === "aguardando_correcao";
    const isDraft = input.requestStatus === "rascunho";
    return {
      tone: "warning",
      eyebrow: "Etapa 2 de 7 · Aprovação",
      title: isDraft
        ? "Envie a solicitação para aprovação"
        : waitingCorrection
          ? "Corrija e reenvie a solicitação vinculada"
          : input.isWarley
            ? "Decida a aprovação da solicitação para liberar a documentação"
            : "Aguardando aprovação do Warley",
      description: waitingCorrection
        ? "A solicitação foi devolvida para ajustes. Ajuste os dados na solicitação para voltar à análise."
        : "Enquanto a solicitação não for aprovada, o anexo de documentos e a contratação ficam bloqueados.",
      primaryAction: waitingCorrection && input.requestId
        ? { label: "Corrigir solicitação", href: `/solicitacoes/${input.requestId}` }
        : { label: "Ir para Aprovações", tab: "aprovacoes" },
      secondaryAction: input.requestId
        ? { label: "Abrir solicitação", href: `/solicitacoes/${input.requestId}` }
        : undefined,
      steps: buildSteps(1),
    };
  }

  if (input.requestStatus === "rejeitada" || input.requestStatus === "cancelada") {
    return {
      tone: "danger",
      eyebrow: "Solicitação interrompida",
      title: input.requestStatus === "rejeitada" ? "Solicitação recusada" : "Solicitação cancelada",
      description: "A solicitação vinculada não seguiu adiante. Revise o histórico ou reabra na aba Aprovações se aplicável.",
      primaryAction: { label: "Ver Aprovações", tab: "aprovacoes" },
      steps: buildSteps(1),
    };
  }

  // Etapa 3: Modo de contratação ou Documentos obrigatórios (7+N)
  if (!input.documentalComplete || !input.contractingMode) {
    const missing = Math.max(0, input.totalDocumentTypesCount - input.validDocumentTypesCount);
    const title = !input.contractingMode
      ? "Defina se é registro de preços ou somente contrato"
      : `Anexe os ${missing} documento(s) obrigatório(s) restante(s)`;
    const description = !input.contractingMode
      ? "Responda o modo de contratação na aba Documentação para habilitar o fluxo correto de ata e contrato."
      : `Faltam ${missing} de ${input.totalDocumentTypesCount} documentos legais para desbloquear a formalização.`;
    return {
      tone: "info",
      eyebrow: "Etapa 3 de 7 · Documentação",
      title,
      description,
      primaryAction: { label: "Ir para Documentação", tab: "documentos" },
      secondaryAction: calendarLink,
      steps: buildSteps(2, { 3: hasCalendar }),
    };
  }

  // Etapa 4: Data da sessão pública (recomendada antes da contratação quando ainda não há instrumentos)
  if (!input.publicSessionDate && !instrumentsReady) {
    return {
      tone: "info",
      eyebrow: "Etapa 4 de 7 · Sessão pública / Pregão",
      title: "Registre a data da sessão pública (pregão)",
      description: "Informar a data do pregão reflete automaticamente no Calendário e pré-preenche a formalização.",
      primaryAction: { label: "Informar data na Documentação", tab: "documentos" },
      secondaryAction: { label: "Seguir para Atas e contratos", tab: "contratacao" },
      steps: buildSteps(3),
    };
  }

  // Etapa 5: Instrumentos contratuais (Ata e/ou Contrato)
  if (!instrumentsReady) {
    const missingAta = requireAta && input.linkedAtasCount === 0;
    const title = missingAta
      ? "Crie ou vincule a Ata de Registro de Preços"
      : "Crie ou vincule o Contrato Administrativo";
    const description = missingAta
      ? "Neste processo de registro de preços, primeiro cadastre/vincule a ata para depois descontar o saldo no contrato."
      : requireAta
        ? "A ata já está vinculada. Agora crie o contrato consumindo o saldo da ata para liberar o recebimento no estoque."
        : "Processo marcado como somente contrato. Cadastre o contrato para liberar formalização e recebimento no estoque.";
    return {
      tone: "info",
      eyebrow: "Etapa 5 de 7 · Ata e Contrato",
      title,
      description,
      primaryAction: { label: "Ir para Atas e contratos", tab: "contratacao" },
      secondaryAction: calendarLink,
      steps: buildSteps(4, { 3: hasCalendar }),
    };
  }

  // Etapa 6: Formalização e homologação
  if (input.formalizationStatus !== "homologado") {
    const waitingHomologation = input.formalizationStatus === "aguardando_homologacao";
    const rejected = input.formalizationStatus === "rejeitada";
    return {
      tone: rejected ? "danger" : "warning",
      eyebrow: "Etapa 6 de 7 · Formalização",
      title: rejected
        ? "Formalização recusada pelo Warley"
        : waitingHomologation
          ? input.isWarley
            ? "Homologue a formalização para liberar o estoque"
            : "Aguardando homologação do Warley"
          : input.isWarley
            ? "Grave a economia e libere o estoque"
            : "Envie a formalização para homologação",
      description: rejected
        ? "Verifique o motivo da recusa na aba Atas e contratos."
        : waitingHomologation
          ? "Instrumentos vinculados. A homologação converte o saldo bloqueado em estoque disponível."
          : "Documentação e instrumentos prontos! Conclua a formalização para apurar a economia e liberar o estoque.",
      primaryAction: { label: "Abrir Formalização", tab: "contratacao" },
      secondaryAction: calendarLink,
      steps: buildSteps(5, { 3: hasCalendar }),
    };
  }

  // Etapa 7: Recebimento físico e Estoque
  const requestFullyReceived =
    input.requestStatus === "atendida" ||
    (input.totalRequested != null &&
      input.totalRequested > 0 &&
      input.totalReceived != null &&
      input.totalReceived >= input.totalRequested);

  if (input.requestId && !requestFullyReceived) {
    return {
      tone: "success",
      eyebrow: "Etapa 7 de 7 · Recebimento e Estoque",
      title: "Contratação homologada — registre o recebimento no estoque",
      description: "Contrato e formalização concluídos. Lance a entrega dos itens na solicitação para atualizar o saldo físico do estoque.",
      primaryAction: { label: "Registrar recebimento no estoque", href: `/solicitacoes/${input.requestId}#recebimento` },
      secondaryAction: { label: "Ver estoque", href: "/estoque" },
      steps: buildSteps(6, { 3: hasCalendar }),
    };
  }

  return {
    tone: "success",
    eyebrow: "Fluxo concluído",
    title: "Processo formalizado e estoque atualizado",
    description: "Todas as etapas de compra, documentação, contratação e estoque foram concluídas.",
    primaryAction: { label: "Consultar estoque", href: "/estoque" },
    secondaryAction: calendarLink,
    steps: buildSteps(7, { 3: hasCalendar }),
  };
}

export interface RequestFlowInput {
  requestId: string;
  councilId: string;
  status: PurchaseRequestStatus;
  canDecide: boolean;
  canCreate: boolean;
  canReceive: boolean;
  linkedProcess: {
    id: string;
    number: string;
    contractingMode: ProcessContractingMode | null;
    documentalComplete: boolean;
    validTypesCount: number;
    totalTypesCount: number;
    publicSessionDate: string | null;
    linkedAtasCount: number;
    linkedContractsCount: number;
    formalizationStatus: FormalizationStatus | null;
  } | null;
  hasReceivableContracts: boolean;
  receiveBlockerMessage: string | null;
}

/**
 * Determina o próximo passo acionável na tela da Solicitação (/solicitacoes/[id]),
 * conectando diretamente aprovação, processo, documentos, contrato e recebimento no estoque.
 */
export function resolveRequestNextStep(input: RequestFlowInput): FlowNextStep {
  const proc = input.linkedProcess;
  const calendarLink: FlowActionLink | undefined = proc?.publicSessionDate
    ? { label: "Ver sessão no calendário", href: calendarHref(proc.publicSessionDate, input.councilId) }
    : undefined;

  if (input.status === "rascunho") {
    return {
      tone: "info",
      eyebrow: "Etapa 1 de 7 · Rascunho",
      title: "Envie a solicitação para aprovação",
      description: "Revise os itens e clique em Enviar para aprovação para encaminhar à fila de decisão.",
      primaryAction: { label: "Ir para ações", href: "#acoes" },
      steps: buildSteps(0),
    };
  }

  if (input.status === "enviada" || input.status === "em_analise") {
    return {
      tone: "warning",
      eyebrow: "Etapa 2 de 7 · Aprovação",
      title: input.canDecide ? "Aguardando sua decisão de aprovação" : "Aguardando aprovação do Warley",
      description: input.canDecide
        ? "Aprove a solicitação abaixo para liberar a documentação do processo e o fluxo de recebimento."
        : "Assim que aprovada, a pasta documental do processo será liberada para anexar os 7 documentos.",
      primaryAction: { label: input.canDecide ? "Decidir agora" : "Acompanhar no processo", href: input.canDecide ? "#acoes" : proc ? `/processos/${proc.id}?aba=aprovacoes` : "#acoes" },
      secondaryAction: input.canDecide && proc ? { label: "Abrir processo", href: `/processos/${proc.id}?aba=aprovacoes` } : undefined,
      steps: buildSteps(1),
    };
  }

  if (input.status === "aguardando_correcao") {
    return {
      tone: "warning",
      eyebrow: "Ajuste solicitado",
      title: "Corrija os dados e reenvie para análise",
      description: "Use o formulário de correção nesta página e depois clique em Reenviar corrigida.",
      primaryAction: { label: "Ir para ações", href: "#acoes" },
      steps: buildSteps(1),
    };
  }

  if (input.status === "rejeitada" || input.status === "cancelada") {
    return {
      tone: "danger",
      eyebrow: input.status === "rejeitada" ? "Solicitação recusada" : "Solicitação cancelada",
      title: input.status === "rejeitada" ? "Compra recusada" : "Solicitação cancelada",
      description: "Consulte o motivo registrado no histórico abaixo.",
      primaryAction: { label: "Ver histórico", href: "#hist" },
      steps: buildSteps(1),
    };
  }

  if (input.status === "atendida") {
    return {
      tone: "success",
      eyebrow: "Fluxo concluído",
      title: "Recebimento concluído e lançado no estoque",
      description: "Todos os itens desta solicitação já foram atendidos e contabilizados no saldo do órgão.",
      primaryAction: { label: "Consultar estoque", href: "/estoque" },
      secondaryAction: proc ? { label: `Abrir processo ${proc.number}`, href: `/processos/${proc.id}` } : undefined,
      steps: buildSteps(7, { 3: Boolean(proc?.publicSessionDate) }),
    };
  }

  // Aprovada / em_atendimento / parcialmente_atendida
  if (!proc) {
    return {
      tone: "warning",
      eyebrow: "Etapa 3 de 7 · Processo",
      title: "Vincule a solicitação a um processo administrativo",
      description: "O recebimento no estoque exige um processo administrativo com contrato vinculado.",
      primaryAction: { label: "Criar processo", href: "/solicitacoes/processos/novo" },
      steps: buildSteps(2),
    };
  }

  if (input.hasReceivableContracts && input.canReceive) {
    const waitingFormalization = proc.formalizationStatus !== "homologado";
    return {
      tone: "success",
      eyebrow: "Etapa 7 de 7 · Recebimento e Estoque",
      title: "Contrato pronto — registre o recebimento no estoque",
      description: waitingFormalization
        ? "O contrato já libera o recebimento físico abaixo. Lembre-se também de concluir a formalização no processo para apurar a economia."
        : "Confira as quantidades entregues abaixo para dar entrada no estoque físico vinculado ao contrato.",
      primaryAction: { label: "Registrar recebimento abaixo", href: "#recebimento" },
      secondaryAction: waitingFormalization
        ? { label: "Abrir formalização no processo", href: `/processos/${proc.id}?aba=contratacao` }
        : { label: "Ver estoque", href: "/estoque" },
      steps: buildSteps(6, { 3: Boolean(proc.publicSessionDate), 5: proc.formalizationStatus === "homologado" }),
    };
  }

  if (!proc.documentalComplete || !proc.contractingMode) {
    const missing = Math.max(0, proc.totalTypesCount - proc.validTypesCount);
    return {
      tone: "info",
      eyebrow: "Etapa 3 de 7 · Documentação",
      title: !proc.contractingMode
        ? `Defina o modo de contratação no Processo ${proc.number}`
        : `Complete a documentação do Processo ${proc.number} (faltam ${missing})`,
      description: "Anexe os documentos obrigatórios e informe a data do pregão no processo para avançar à contratação.",
      primaryAction: { label: "Abrir documentação do processo", href: `/processos/${proc.id}?aba=documentos` },
      secondaryAction: calendarLink,
      steps: buildSteps(2, { 3: Boolean(proc.publicSessionDate) }),
    };
  }

  const requireAta = needsAta(proc.contractingMode);
  const instrumentsReady = (!requireAta || proc.linkedAtasCount > 0) && proc.linkedContractsCount > 0;
  if (!instrumentsReady || input.receiveBlockerMessage) {
    return {
      tone: "warning",
      eyebrow: "Etapa 5 de 7 · Contrato e Recebimento",
      title: "Cadastre os instrumentos contratuais para liberar o recebimento",
      description:
        input.receiveBlockerMessage ??
        (requireAta && proc.linkedAtasCount === 0
          ? "Vincule a ata e o contrato no processo para liberar a entrada no estoque."
          : "Vincule o contrato ao processo para liberar o recebimento nesta solicitação."),
      primaryAction: { label: "Ir para Atas e contratos", href: `/processos/${proc.id}?aba=contratacao` },
      secondaryAction: calendarLink ?? { label: "Criar contrato direto", href: `/contratos/novo?processId=${proc.id}` },
      steps: buildSteps(4, { 3: Boolean(proc.publicSessionDate) }),
    };
  }

  return {
    tone: "info",
    eyebrow: "Etapa 6 de 7 · Acompanhamento",
    title: "Acompanhe a formalização e o estoque",
    description: "Os instrumentos já estão vinculados ao processo. Acompanhe a homologação ou consulte o estoque do órgão.",
    primaryAction: { label: `Abrir processo ${proc.number}`, href: `/processos/${proc.id}?aba=contratacao` },
    secondaryAction: { label: "Ver estoque", href: "/estoque" },
    steps: buildSteps(5, { 3: Boolean(proc.publicSessionDate) }),
  };
}
