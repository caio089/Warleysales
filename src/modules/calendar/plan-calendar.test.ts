import { describe, expect, it } from "vitest";
import { calendarMarks, countsByMonth, monthWeeks, plannedMonthIndexes, resolveCalendarCouncil } from "./plan-calendar";

const note = [
  "PCA 2027, item 3.",
  "Grupo: A. Administração.",
  "Prioridade Alta.",
  "Mês previsto: Out.",
  "Vencimento atual: 24/10/2026 [VERIFICAR].",
  "Forma prevista: Nova licitação.",
  "Valor no plano: R$ 10,00.",
  "Valor estimado gravado: R$ 10,00.",
].join(" ");

describe("calendário do plano", () => {
  it("entende mês, faixa e trimestre", () => {
    expect(plannedMonthIndexes("Out")).toEqual([9]);
    expect(plannedMonthIndexes("Mai/Jun")).toEqual([4, 5]);
    expect(plannedMonthIndexes("2º trim")).toEqual([3, 4, 5]);
    expect(plannedMonthIndexes("1º sem")).toEqual([0, 1, 2, 3, 4, 5]);
    expect(plannedMonthIndexes("A definir")).toEqual([]);
  });

  it("marca a conclusão em 2027 e o vencimento no dia informado", () => {
    const marks = calendarMarks([{ id: "req-1", councilId: "org-1", title: "Locação", notes: [note] }]);
    expect(marks).toEqual([
      expect.objectContaining({ kind: "concluir", year: 2027, month: 9, day: "2027-10-01" }),
      expect.objectContaining({ kind: "vencimento", day: "2026-10-24", year: 2026, month: 9 }),
    ]);
  });

  it("trava o calendário no único órgão do usuário", () => {
    expect(resolveCalendarCouncil(["sfapi"], "outro-orgao")).toBe("sfapi");
    expect(resolveCalendarCouncil(["sfapi", "crcpi"], "crcpi")).toBe("crcpi");
    expect(resolveCalendarCouncil(["sfapi", "crcpi"], "alheio")).toBeNull();
  });

  it("conta as contratações de cada mês do ano", () => {
    const marks = calendarMarks([{ id: "req-1", councilId: "org-1", title: "Locação", notes: [note] }]);
    const counts = countsByMonth(marks, 2027);
    expect(counts[9]).toBe(1);
    expect(counts.reduce((total, count) => total + count, 0)).toBe(1);
  });

  it("começa a semana na segunda-feira", () => {
    const weeks = monthWeeks(2026, 10);
    expect(weeks[0]?.[0]).toBeNull();
    expect(weeks[0]?.[6]).toBe(1);
  });

  it("distribui o CREF nos primeiros dias do mês da licitação", () => {
    const cref = "cref15";
    const crefNote = (item: number, planned: string, suggestion = false) => [
      `PCA 2027 CREF15, item ${item}.`,
      "Grupo: Frota.",
      `Classificação no documento: ${suggestion ? "sugestão em vermelho, a validar pela Presidência" : "contratação confirmada"}.`,
      "Vencimento atual: não informado.",
      "Forma prevista: Pregão eletrônico.",
      "Valor do plano: a estimar.",
      "Valor numérico não gravado porque o PCA não definiu montante fechado.",
      `Mês previsto: ${planned}.`,
      suggestion ? "Manter em rascunho até a validação da Presidência." : "Demanda confirmada no PCA e encaminhada para condução do processo.",
    ].join(" ");
    const source = (id: string, item: number, planned: string) => ({
      id, councilId: cref, title: `Item ${item}`, notes: [crefNote(item, planned)],
    });
    const marks = calendarMarks([
      source("a", 11, "01/01/2027"),
      source("b", 1, "01/01/2027"),
      source("c", 14, "1º trim"),
      source("d", 27, "1º trim"),
      source("e", 9, "15/06/2027"),
      { id: "crc", councilId: "crc", title: "Locação", notes: [note] },
    ], 2027, { spreadFirstDaysCouncilIds: [cref] });
    const dayOf = (id: string) => marks.find((mark) => mark.requestId === id && mark.kind === "concluir")?.day;
    expect(dayOf("b")).toBe("2027-01-01");
    expect(dayOf("a")).toBe("2027-01-02");
    expect(dayOf("c")).toBe("2027-01-03");
    expect(dayOf("d")).toBe("2027-02-01");
    expect(dayOf("e")).toBe("2027-06-15");
    expect(marks.find((mark) => mark.requestId === "crc" && mark.kind === "concluir")).toMatchObject({ day: "2027-10-01", month: 9 });
    expect(marks.filter((mark) => mark.requestId === "c" && mark.kind === "concluir")).toHaveLength(1);
  });

  it("abre a grade mensal no domingo e preserva datas e períodos sem duplicar a demanda", () => {
    expect(monthWeeks(2026, 10, 0)[0]?.[0]).toBe(1);
    const notes = [note.replace("Out.", "02/01/2027.").replace("24/10/2026 [VERIFICAR]", "DEZ/JAN")];
    const marks = calendarMarks([{ id: "req-1", councilId: "org-1", title: "Locação", notes }]);
    expect(marks[0]?.day).toBe("2027-01-02");
    expect(marks.filter((mark) => mark.kind === "vencimento")).toEqual([
      expect.objectContaining({ month: 11, day: null, detail: "DEZ/JAN" }),
      expect.objectContaining({ month: 0, day: null, detail: "DEZ/JAN" }),
    ]);
    expect(countsByMonth(marks, 2027)[0]).toBe(1);
  });
});
