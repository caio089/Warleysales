import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { extractText, getDocumentProxy } from "unpdf";
import { detailedReportPdf } from "./detailed-pdf";
import { buildChartsForDetailedReport } from "./detailed-charts";
import type { DetailedReport } from "./detailed";

describe("relatório detalhado em PDF com papel timbrado, gráficos e insights", () => {
  it("gera PDF paginado em papel timbrado com gráficos, leitura executiva e tabela legível", async () => {
    const preview: DetailedReport = {
      title: "Relatório de processos",
      filters: ["De: 2026-11-01", "Até: 2026-11-30"],
      summary: "80 registro(s) encontrados para os filtros selecionados.",
      indicators: [
        { label: "concluido", value: "50" },
        { label: "em_andamento", value: "30" },
        { label: "Com solicitação aprovada", value: "60" },
      ],
      columns: ["Número", "Objeto", "Órgão", "Situação", "Modalidade"],
      rows: Array.from({ length: 80 }, (_, i) => [
        `${i + 1}/2026`,
        `Aquisição de material ${i + 1}`,
        i % 2 === 0 ? "CREF15" : "CRC",
        i < 50 ? "concluido" : "em_andamento",
        i % 3 === 0 ? "registro_precos" : "contrato",
      ]),
      limitations: ["Processos antigos podem não ter responsável."],
    };

    const bytes = await detailedReportPdf(preview, "Gestor de teste", new Date("2026-11-26T12:00:00Z"), {
      branding: { institution: "Warley Sales", subtitle: "Licitações & Gestão Operacional" },
      scopeLabel: "Todos os órgãos autorizados",
    });

    expect(new TextDecoder().decode(bytes.subarray(0, 5))).toBe("%PDF-");
    const pdf = await PDFDocument.load(bytes);
    expect(pdf.getPageCount()).toBeGreaterThan(1);

    const doc = await getDocumentProxy(bytes);
    try {
      const extracted = await extractText(doc, { mergePages: true });
      const text = String(extracted.text);
      expect(text).toContain("Warley Sales");
      expect(text).toContain("Painel Visual e Gráficos");
      expect(text).toContain("Processos por situação");
      expect(text).toContain("LEITURA EXECUTIVA DOS DADOS");
      expect(text).toContain("Em andamento");
      expect(text).toContain("Registro de preços");
    } finally {
      await doc.destroy();
    }
  });

  it("gera 4 gráficos distintos para o relatório de licitações do mês", () => {
    const report: DetailedReport = {
      title: "Licitações previstas em Outubro de 2027",
      filters: ["Mês: Outubro de 2027"],
      summary: "2 registro(s) encontrados.",
      indicators: [{ label: "Licitações no mês", value: "2" }],
      columns: ["Licitação", "Órgão", "Dia previsto", "Prioridade", "Como o plano informou", "Origem", "Processo"],
      rows: [
        ["Locação de veículos", "CRC", "15/10/2027", "Alta", "15/10/2027", "Demanda do PCA 2027", "12/2027"],
        ["Material de expediente", "CREF15", "01/10/2027 (provisório)", "Média", "Out", "Demanda do PCA 2027", "Ainda sem processo"],
      ],
      limitations: [],
    };
    const charts = buildChartsForDetailedReport(report);
    expect(charts).toHaveLength(4);
    expect(charts.map((c) => c.kind)).toEqual(["donut", "horizontal-bar", "stacked-bar", "vertical-bar"]);
  });
});
