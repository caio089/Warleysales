import { describe, expect, it } from "vitest";
import {
  buildDetailedReportUrl,
  currentFortalezaMonth,
  DETAILED_REPORT_CARDS,
  formatMonthKey,
  isValidMonthKey,
} from "./detailed-download";

describe("montagem direta de URLs da Central de Relatórios", () => {
  it("expõe os 7 relatórios diretos na ordem esperada", () => {
    expect(DETAILED_REPORT_CARDS.map((item) => item.kind)).toEqual([
      "licitacoes",
      "processos",
      "contratos",
      "atas",
      "estoque",
      "estagiarios",
      "colaborador",
    ]);
  });

  it("exige mês válido para licitações e estagiários", () => {
    expect(buildDetailedReportUrl({ kind: "licitacoes" })).toBeNull();
    expect(buildDetailedReportUrl({ kind: "licitacoes", month: "2026-13" })).toBeNull();
    expect(buildDetailedReportUrl({ kind: "estagiarios", month: "" })).toBeNull();

    expect(
      buildDetailedReportUrl({
        kind: "licitacoes",
        month: "2026-12",
        councilId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      }),
    ).toBe("/api/reports/detailed?kind=licitacoes&councilId=aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa&month=2027-12");

    expect(buildDetailedReportUrl({ kind: "estagiarios", month: "2026-11" })).toBe(
      "/api/reports/detailed?kind=estagiarios&month=2026-11",
    );
  });

  it("gera download direto sem mês para contratos, atas e estoque mesmo quando há mês preenchido", () => {
    for (const kind of ["contratos", "atas", "estoque"] as const) {
      expect(buildDetailedReportUrl({ kind, month: "2026-12", useMonth: true })).toBe(
        `/api/reports/detailed?kind=${kind}`,
      );
      expect(
        buildDetailedReportUrl({
          kind,
          month: "2026-12",
          councilId: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
        }),
      ).toBe(`/api/reports/detailed?kind=${kind}&councilId=bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb`);
    }
  });

  it("aplica mês opcional em processos apenas quando ativado", () => {
    expect(buildDetailedReportUrl({ kind: "processos", month: "2026-12", useMonth: false })).toBe(
      "/api/reports/detailed?kind=processos",
    );
    expect(buildDetailedReportUrl({ kind: "processos", month: "2026-12", useMonth: true })).toBe(
      "/api/reports/detailed?kind=processos&month=2027-12",
    );
  });

  it("exige colaborador e suporta mês opcional no relatório individual", () => {
    expect(buildDetailedReportUrl({ kind: "colaborador", month: "2026-12" })).toBeNull();
    expect(
      buildDetailedReportUrl({
        kind: "colaborador",
        actorId: "11111111-1111-4111-8111-111111111111",
        month: "2026-12",
        useMonth: false,
      }),
    ).toBe("/api/reports/detailed?kind=colaborador&actorId=11111111-1111-4111-8111-111111111111");
    expect(
      buildDetailedReportUrl({
        kind: "colaborador",
        actorId: "11111111-1111-4111-8111-111111111111",
        month: "2026-12",
        useMonth: true,
        councilId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      }),
    ).toBe(
      "/api/reports/detailed?kind=colaborador&councilId=aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa&month=2026-12&actorId=11111111-1111-4111-8111-111111111111",
    );
  });

  it("formata o mês e respeita o fuso de Fortaleza na virada do mês", () => {
    expect(isValidMonthKey("2026-01")).toBe(true);
    expect(isValidMonthKey("2026-00")).toBe(false);
    expect(formatMonthKey("2026-12")).toBe("Dezembro/2026");
    expect(formatMonthKey("invalido")).toBe("");
    // 02:30Z de 01/12/2026 ainda é 23:30 de 30/11/2026 em Fortaleza (UTC-3).
    expect(currentFortalezaMonth(new Date("2026-12-01T02:30:00Z"))).toBe("2026-11");
  });
});
