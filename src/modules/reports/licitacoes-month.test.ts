import { describe, expect, it } from "vitest";
import { licitacoesNoMes } from "./licitacoes-month";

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
    expect(licitacoesNoMes([source], { "org-1": "CRC" }, {}, "2026-10", [])).toEqual([]);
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
});
