import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { loadScreen } from "@/server/screen";
import { ReportCentral } from "./central";

vi.mock("@/server/screen", () => ({ loadScreen: vi.fn() }));
vi.mock("@/modules/reports/presentation", () => ({ presentDetailedReport: (report: unknown) => report }));

describe("exportação da Central de Relatórios", () => {
  it("envia o órgão escolhido no formulário atual, sem usar o filtro da última visualização", async () => {
    vi.mocked(loadScreen)
      .mockResolvedValueOnce({ kind: "ok", data: { title: "Relatório de processos", filters: [], summary: "", indicators: [], columns: [], rows: [], limitations: [] } })
      .mockResolvedValueOnce({ kind: "ok", data: { all: [], eligible: [], names: { councils: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", label: "ODCRC" }], suppliers: [], materials: [], people: [], atas: [] } } });

    const html = renderToStaticMarkup(await ReportCentral({ raw: { kind: "processos" } }));
    const form = html.match(/<form\b[\s\S]*?<\/form>/)?.[0];

    expect(form).toContain('name="councilId"');
    expect(form).toContain('value="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"');
    expect(form).toMatch(/<button[^>]*formAction="\/api\/reports\/detailed"[^>]*formMethod="get"/i);
    expect(html).not.toContain('href="/api/reports/detailed?');
  });
});
