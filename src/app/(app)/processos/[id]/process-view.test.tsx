import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
vi.mock("@/modules/processes/estimated-value-action", () => ({ saveProcessEstimatedValue: vi.fn() }));
import { formatCurrency } from "@/shared/lib/format";
vi.mock("@/modules/processes/exception-action", () => ({ documentExceptionAction: vi.fn() }));
vi.mock("@/modules/processes/contracting-mode-action", () => ({ saveProcessContractingMode: vi.fn() }));
vi.mock("@/modules/processes/validity-start-action", () => ({ saveProcessValidityStartDate: vi.fn() }));
vi.mock("@/modules/processes/price-research-action", () => ({ saveProcessPriceResearch: vi.fn() }));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

vi.mock("@/modules/documents/actions", () => ({
  downloadUrlAction: vi.fn(),
  unlinkDocumentFormAction: vi.fn(),
  manualDeleteFormAction: vi.fn(),
  prepareDocumentUploadAction: vi.fn(),
  confirmDocumentUploadAction: vi.fn(),
}));

vi.mock("@/modules/formalizations/actions", () => ({
  submitFormalizationFormAction: vi.fn(),
  homologateFormalizationAction: vi.fn(),
  rejectFormalizationAction: vi.fn(),
}));

vi.mock("@/modules/processes/actions", () => ({
  classifyProcessFormAction: vi.fn(),
  savePublicSessionDateFormAction: vi.fn(),
  changeProcessStatusFormAction: vi.fn(),
  registerClosingReportFormAction: vi.fn(),
}));

vi.mock("@/modules/atas/actions", () => ({
  linkAtaProcessFormAction: vi.fn(),
  ataStepFormAction: vi.fn(),
  createAtaFormAction: vi.fn(),
}));

vi.mock("@/modules/contracts/actions", () => ({
  linkContractProcessFormAction: vi.fn(),
  createContractFormAction: vi.fn(),
}));

vi.mock("@/modules/purchases/actions", () => ({
  receiveFormAction: vi.fn(),
  requestStepFormAction: vi.fn(),
  createRequestFormAction: vi.fn(),
}));

import { ProcessView, processTabFromSearch, type ProcessViewProps } from "./process-view";

const BASE_PROPS: ProcessViewProps = {
  view: {
    process: {
      id: "proc-101",
      councilId: "council-1",
      sequence: 42,
      year: 2026,
      number: "042/2026",
      title: "Aquisição de Insumos Odontológicos",
      status: "em_andamento",
      documentalCompletedAt: null,
      snapshot: null,
      closingReportRegistered: false,
      closingJustification: null,
      createdBy: "user-1",
      createdAt: new Date("2026-01-15T10:00:00Z"),
    },
    progress: {
      validTypes: ["DFD", "ETP", "MR"],
      missingTypes: ["TR", "PP", "PJ", "ED"],
      percent: 43,
      isComplete: false,
    },
    displayPercent: 43,
    completion: "pendente",
  },
  documents: [
    {
      id: "doc-1",
      processId: "proc-101",
      typeCode: "DFD",
      fileName: "dfd_anexo.pdf",
      storagePath: "proc-101/dfd.pdf",
      size: 1048576,
      sha256: "abc123",
      uploadedBy: "user-1",
      createdAt: new Date("2026-01-15T10:00:00Z"),
      linkStatus: "active",
      uploadStatus: "confirmed",
      retentionState: "retained",
    },
  ],
  formalization: null,
  suppliers: [
    { id: "sup-1", name: "Dental Cremer Ltda", cnpj: "12345678000195", active: true },
  ],
  canManage: true,
  canUnlink: true,
  canRegisterClosing: true,
  isWarley: false,
  defaultEstimatedValue: 50000,
  requestId: "req-1",
  requestItems: [
    { materialId: "mat-1", name: "Resina Fotopolimerizável", quantity: 100 },
  ],
  linkedAtas: [
    { id: "ata-1", number: "ATA 01/2026", endDate: "2026-12-31", status: "Vigente" },
  ],
  linkedContracts: [
    { id: "ctr-1", number: "CTR 05/2026", object: "Fornecimento de Resinas", value: 48000, endDate: "2026-12-31" },
  ],
};

describe("ProcessView", () => {
  it("exibe o cartão de classificação somente em processos avulsos", () => {
    const linked = renderToStaticMarkup(<ProcessView {...BASE_PROPS} />);
    expect(linked).not.toContain("Responsável e tipo do processo");
    expect(linked).not.toContain("Salvar responsável e tipo");

    const standalone = renderToStaticMarkup(<ProcessView {...BASE_PROPS} requestId={null} />);
    expect(standalone).toContain("Responsável atribuído");
  });

  it("usa aba documentos quando URL não tem aba ou tem aba inválida e aceita aba válida", () => {
    expect(processTabFromSearch("?filtro=aberto")).toBe("documentos");
    expect(processTabFromSearch("?aba=desconhecida&filtro=aberto")).toBe("documentos");
    expect(processTabFromSearch("?aba=desconhecida", "contratacao")).toBe("contratacao");
    expect(processTabFromSearch("?aba=governanca&filtro=aberto")).toBe("governanca");
    expect(processTabFromSearch("?aba=aprovacoes")).toBe("aprovacoes");
    expect(processTabFromSearch("?aba=historico")).toBe("historico");
  });
  it("renderiza o ProcessHeader no topo com número, título do item e métricas", () => {
    const html = renderToStaticMarkup(<ProcessView {...BASE_PROPS} />);

    expect(html).toContain("Processo 042/2026");
    expect(html).toContain("Resina Fotopolimerizável");
    expect(html).toContain("Aquisição de Insumos Odontológicos");
    expect(html).toContain("Valor Estimado");
    expect(html).toContain(formatCurrency(50000));
    expect(html).toContain("3/7 (43%)");
  });

  it("renderiza a barra de abas com role='tablist' e as abas com ícones e labels", () => {
    const html = renderToStaticMarkup(<ProcessView {...BASE_PROPS} />);

    expect(html).toContain('role="tablist"');
    expect(html).toContain("Aprovações");
    expect(html).toContain("Documentação (7+N)");
    expect(html).toContain("Atas e contratos");
    expect(html).toContain("Governança");
    expect(html).toContain("Histórico");
  });

  it("ativa a aba de Documentação por padrão exibindo DocumentationTab", () => {
    const html = renderToStaticMarkup(<ProcessView {...BASE_PROPS} />);

    // Tab button ativo
    expect(html).toContain('id="tab-documentos"');
    expect(html).toContain('aria-selected="true"');

    // Tabpanel ativo de documentação
    expect(html).toContain('id="panel-documentos"');
    expect(html).toContain("Documentos Obrigatórios (Lei 14.133 / PNCP)");
    expect(html).toContain("dfd_anexo.pdf");

    // Conteúdos das outras abas não são renderizados no DOM
    expect(html).not.toContain("Instrumentos Contratuais Vinculados");
    expect(html).not.toContain("Governança &amp; Situação Administrativa");
  });

  it("ativa a aba de Contratação quando initialTab='contratacao' exibindo ContractingTab", () => {
    const html = renderToStaticMarkup(
      <ProcessView {...BASE_PROPS} initialTab="contratacao" />,
    );

    // Tab button contratacao ativo
    expect(html).toContain('id="tab-contratacao"');
    expect(html).toContain('aria-selected="true"');

    // Tabpanel ativo de contratação
    expect(html).toContain('id="panel-contratacao"');
    expect(html).toContain("Instrumentos Contratuais Vinculados");
    expect(html).toContain("ATA 01/2026");
    expect(html).toContain("CTR 05/2026");

    // Conteúdo de documentação não renderizado
    expect(html).not.toContain("Documentos Obrigatórios (Lei 14.133 / PNCP)");
  });

  it("ativa a aba de Governança quando initialTab='governanca' exibindo GovernanceTab", () => {
    const html = renderToStaticMarkup(
      <ProcessView {...BASE_PROPS} initialTab="governanca" />,
    );

    // Tab button governanca ativo
    expect(html).toContain('id="tab-governanca"');
    expect(html).toContain('aria-selected="true"');

    // Tabpanel ativo de governança
    expect(html).toContain('id="panel-governanca"');
    expect(html).toContain("Governança &amp; Situação Administrativa");
    expect(html).toContain("Trilha de Auditoria &amp; Conformidade");

    // Conteúdo de documentação não renderizado
    expect(html).not.toContain("Documentos Obrigatórios (Lei 14.133 / PNCP)");
  });

  it("ativa a aba de Histórico quando initialTab='historico' exibindo HistoryTab", () => {
    const html = renderToStaticMarkup(
      <ProcessView
        {...BASE_PROPS}
        initialTab="historico"
        history={[
          {
            id: "h1",
            title: "DFD colocado",
            occurredAt: "2026-01-12T10:00:00.000Z",
          },
        ]}
      />,
    );

    expect(html).toContain('id="tab-historico"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain('id="panel-historico"');
    expect(html).toContain("Histórico do processo");
    expect(html).toContain("DFD colocado");
  });

  it("renderiza badges nas abas com indicadores de volume", () => {
    const html = renderToStaticMarkup(<ProcessView {...BASE_PROPS} />);

    // Aba de documentação mostra contagem de válidos/obrigatórios
    expect(html).toContain("3/7");
    // Aba de contratação mostra número de instrumentos ligados (1 ata + 1 contrato = 2)
    expect(html).toContain("2");
  });

  it("utiliza o título do processo como nome principal quando não há item único na requisição", () => {
    const html = renderToStaticMarkup(
      <ProcessView {...BASE_PROPS} requestItems={[]} />,
    );

    expect(html).toContain("<h1");
    expect(html).toContain("Aquisição de Insumos Odontológicos");
  });

  it("exibe 'Produto disponível' quando a formalização está homologada", () => {
    const html = renderToStaticMarkup(
      <ProcessView
        {...BASE_PROPS}
        formalization={{
          id: "form-1",
          processId: "proc-101",
          requestId: "req-1",
          councilId: "council-1",
          supplierId: "sup-1",
          instrumentType: "contrato",
          instrumentNumber: "CTR 05/2026",
          estimatedValue: 50000,
          contractedValue: 48000,
          savingsValue: 2000,
          savingsPercent: 4,
          status: "homologado",
          homologatedBy: "user-1",
          homologatedAt: new Date("2026-01-20T10:00:00Z"),
          homologationNote: null,
          createdBy: "user-1",
          createdAt: new Date("2026-01-15T10:00:00Z"),
        }}
      />,
    );

    expect(html).toContain("Produto disponível");
  });

  it("exibe 'Falta gravar a contratação' quando os documentos e instrumentos estão prontos mas formalização pendente", () => {
    const html = renderToStaticMarkup(
      <ProcessView
        {...BASE_PROPS}
        view={{
          ...BASE_PROPS.view,
          progress: {
            ...BASE_PROPS.view.progress,
            isComplete: true,
            validTypes: ["DFD", "ETP", "MR", "TR", "PP", "PJ", "ED"],
          },
          completion: "completa",
        }}
      />,
    );

    expect(html).toContain("Falta gravar a contratação");
  });

  it("mantém acessibilidade estrita com aria-controls, aria-labelledby e tabIndex", () => {
    const html = renderToStaticMarkup(<ProcessView {...BASE_PROPS} />);

    // Checa ligação semântica entre abas e painéis
    expect(html).toContain('aria-controls="panel-documentos"');
    expect(html).toContain('id="tab-documentos" aria-selected="true" aria-controls="panel-documentos" tabindex="0"');
    expect(html).toContain('id="tab-contratacao" aria-selected="false" aria-controls="panel-contratacao" tabindex="-1"');
    expect(html).toContain('aria-controls="panel-contratacao"');
    expect(html).toContain('aria-controls="panel-governanca"');
    expect(html).toContain('aria-controls="panel-historico"');

    expect(html).toContain('id="panel-documentos" aria-labelledby="tab-documentos"');
    expect(html).toContain('id="panel-contratacao" aria-labelledby="tab-contratacao"');
    expect(html).toContain('id="panel-governanca" aria-labelledby="tab-governanca"');
    expect(html).toContain('id="panel-historico" aria-labelledby="tab-historico"');
  });

  it("exibe o banner de próximo passo no fluxo e aponta para recebimento após homologação", () => {
    const html = renderToStaticMarkup(
      <ProcessView
        {...BASE_PROPS}
        view={{
          ...BASE_PROPS.view,
          process: {
            ...BASE_PROPS.view.process,
            contractingMode: "registro_precos",
            publicSessionDate: "2026-12-20",
          },
          progress: {
            ...BASE_PROPS.view.progress,
            isComplete: true,
            validTypes: ["DFD", "ETP", "MR", "TR", "PP", "PJ", "ED"],
          },
          completion: "completa",
        }}
        formalization={{
          id: "form-1",
          processId: "proc-101",
          requestId: "req-1",
          councilId: "council-1",
          supplierId: "sup-1",
          instrumentType: "contrato",
          instrumentNumber: "CTR 05/2026",
          estimatedValue: 50000,
          contractedValue: 48000,
          savingsValue: 2000,
          savingsPercent: 4,
          status: "homologado",
          homologatedBy: "user-1",
          homologatedAt: new Date("2026-01-20T10:00:00Z"),
          homologationNote: null,
          createdBy: "user-1",
          createdAt: new Date("2026-01-15T10:00:00Z"),
        }}
      />,
    );

    expect(html).toContain("Próximo passo no fluxo");
    expect(html).toContain("/solicitacoes/req-1#recebimento");
    expect(html).toContain("/estoque");
  });
});
