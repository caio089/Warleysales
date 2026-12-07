import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ReportDownloadGrid } from "./report-download-grid";

describe("ReportDownloadGrid", () => {
  const councils = [
    { id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", acronym: "CRA", name: "Conselho Regional de Administração" },
    { id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", acronym: "CREF15", name: "Conselho Regional de Educação Física" },
  ];

  const collaborators = [
    { id: "11111111-1111-4111-8111-111111111111", fullName: "Maria Luiza" },
  ];

  it("renderiza os 7 relatórios diretos sem prévia e sem campos técnicos", () => {
    const html = renderToStaticMarkup(
      <ReportDownloadGrid
        councils={councils}
        collaborators={collaborators}
        defaultMonth="2026-12"
      />,
    );

    expect(html).toContain("Licitações do mês");
    expect(html).toContain("Processos");
    expect(html).toContain("Contratos");
    expect(html).toContain("Atas");
    expect(html).toContain("Estoque");
    expect(html).toContain("Estagiários");
    expect(html).toContain("Colaborador");

    // Links diretos para download em PDF sem etapa intermediária de prévia.
    expect(html).toContain("/api/reports/detailed?kind=licitacoes&amp;month=2027-12");
    expect(html).toContain("/api/reports/detailed?kind=processos&amp;month=2027-12");
    expect(html).toContain("/api/reports/detailed?kind=contratos");
    expect(html).toContain("/api/reports/detailed?kind=atas");
    expect(html).toContain("/api/reports/detailed?kind=estoque");
    expect(html).toContain("/api/reports/detailed?kind=estagiarios&amp;month=2026-12");

    // Seletor humano de órgãos e colaboradores.
    expect(html).toContain("Todos os órgãos");
    expect(html).toContain("CRA — Conselho Regional de Administração");
    expect(html).toContain("Maria Luiza");

    // Campos técnicos e prévia foram removidos.
    for (const forbidden of [
      "Órgão (ID)",
      "Empresa (ID)",
      "Produto (ID)",
      "Situação",
      "Modalidade",
      "Tipo de processo",
      "Data do processo",
      "Visualizar relatório",
      "Prévia",
    ]) {
      expect(html).not.toContain(forbidden);
    }
  });

  it("dispensa seletor de órgão quando há apenas um órgão autorizado e avisa quando não há colaboradores elegíveis", () => {
    const html = renderToStaticMarkup(
      <ReportDownloadGrid
        councils={[councils[0]!]}
        collaborators={[]}
        defaultMonth="2026-12"
      />,
    );

    expect(html).not.toContain("Todos os órgãos");
    expect(html).toContain("CRA — Conselho Regional de Administração");
    expect(html).toContain("/api/reports/detailed?kind=contratos&amp;councilId=aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa");
    expect(html).toContain("Nenhum colaborador elegível disponível para emissão individual.");
  });
});
