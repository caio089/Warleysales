import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/modules/calendar/appointment-actions", () => ({
  saveAppointment: vi.fn(),
  scheduleFollowUp: vi.fn(),
}));

import { AgendaBoard } from "./agenda-board";

describe("AgendaBoard", () => {
  it("destaca a sessão pública na data informada pelo processo", () => {
    const html = renderToStaticMarkup(
      <AgendaBoard
        today="2026-12-01"
        initialDate="2026-12-07"
        initialCouncil=""
        councils={[]}
        writable={[]}
        people={[]}
        monthPlans={[]}
        initialView="dia"
        events={[{
          id: "public-session:process-1",
          type: "sessao_publica",
          councilId: "council-1",
          day: "2026-12-07",
          title: "Sessão pública · 001/2026",
          description: "Aquisição de materiais",
        }]}
      />,
    );

    expect(html).toContain("Sessão pública");
    expect(html).toContain("001/2026");
    expect(html).toContain("border-red-600");
    expect(html).toContain("ring-red-500/40");
  });
});
