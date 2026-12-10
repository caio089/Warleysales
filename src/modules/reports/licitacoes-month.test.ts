import { describe, expect, it } from "vitest";
import { licitacaoValueLabel, licitacoesNoMes } from "./licitacoes-month";

const note = [
  "PCA 2027, item 3.",
  "Grupo: A. Administração.",
  "Prioridade Alta.",
  "Mês previsto: Out.",
  "Vencimento atual: 24/10/2026 [VERIFICAR].",
  "Forma prevista: Nova licitação.",
  "Valor no plano: R$ 10,00.",
].join(" ");

describe("licitações previstas no mês", () => {
  const source = {
    id: "req-1",
    councilId: "org-1",
    title: "Locação de veículos",
    processId: "proc-1",
    notes: [note],
  };

  it("lista a licitação do mês e deixa o vencimento de fora", () => {
    const october = licitacoesNoMes([source], { "org-1": "CRC" }, { "proc-1": "12/2027" }, "2027-10", []);
    expect(october).toEqual([
      expect.objectContaining({
        title: "Locação de veículos",
        council: "CRC",
        dayLabel: "01/10/2027 (provisório)",
        priority: "Alta",
        process: "12/2027",
      }),
    ]);
    expect(licitacoesNoMes([source], { "org-1": "CRC" }, { "proc-1": "12/2027" }, "2026-10", [])).toEqual(october);
    expect(licitacoesNoMes([source], { "org-1": "CRC" }, {}, "2027-11", [])).toEqual([]);
  });

  it("mantém a data quando o plano informa um dia que não é o dia 1º", () => {
    const dated = {
      ...source,
      notes: [note.replace("Mês previsto: Out.", "Mês previsto: 15/06/2027.")],
    };
    const rows = licitacoesNoMes([dated], { "org-1": "CRC" }, {}, "2027-06", []);
    expect(rows[0]?.dayLabel).toBe("15/06/2027");
  });

  it("trata janeiro escolhido em 2026 como janeiro do calendário de 2027", () => {
    const cref = {
      ...source,
      councilId: "cref-15",
      title: "Assessoria jurídica",
      notes: ["PCA 2027 CREF15, item 1. Mês previsto: 01/01/2027. Vencimento atual: não informado. Forma prevista: Nova licitação."],
    };
    const rows = licitacoesNoMes([cref], { "cref-15": "CREF15" }, {}, "2026-01", ["cref-15"]);
    expect(rows).toHaveLength(1);
    expect(rows[0]?.title).toBe("Assessoria jurídica");
    expect(rows[0]?.dayLabel).toContain("/01/2027");
  });

  it("mostra o responsável e troca o estimado pelo valor do contrato", () => {
    const owned = { ...source, ownerName: "Ana Souza", estimatedValue: 1000, contractedValue: 850 };
    const rows = licitacoesNoMes([owned], { "org-1": "CRC" }, { "proc-1": "12/2027" }, "2027-10", []);
    expect(rows[0]?.owner).toBe("Ana Souza");
    expect(licitacaoValueLabel(rows[0]!.estimatedValue, rows[0]!.contractedValue)).toBe("R$ 850,00");
    expect(licitacaoValueLabel(1000, null)).toBe("R$ 1.000,00 (estimado)");
    expect(licitacaoValueLabel(null, null)).toBe("A estimar");
  });
});
