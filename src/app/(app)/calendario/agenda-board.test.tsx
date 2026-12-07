import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  COUNCIL_TONE_CREF,
  COUNCIL_TONE_CRC,
  councilShortLabel,
  councilToneClasses,
} from "@/modules/calendar/council-display";

vi.mock("@/modules/calendar/appointment-actions", () => ({
  saveAppointment: vi.fn(),
  scheduleFollowUp: vi.fn(),
}));

import { AgendaBoard } from "./agenda-board";

const crefCouncil = { value: "cref-15", label: "CREF15" };
const crcCouncil = { value: "crc-pi", label: "CRCPI" };
const otherCouncil = { value: "org-x", label: "COREN" };

describe("council display", () => {
  it("normaliza siglas curtas para famílias CRC e CREF", () => {
    expect(councilShortLabel("CRCPI")).toBe("CRC");
    expect(councilShortLabel("CREF15")).toBe("CREF");
    expect(councilShortLabel("COREN")).toBe("COREN");
  });

  it("atribui tons distintos e estáveis por órgão", () => {
    expect(councilToneClasses("CRCPI", crcCouncil.value)).toBe(COUNCIL_TONE_CRC);
    expect(councilToneClasses("CREF15", crefCouncil.value)).toBe(COUNCIL_TONE_CREF);
    expect(councilToneClasses("COREN", otherCouncil.value)).not.toBe(COUNCIL_TONE_CRC);
    expect(councilToneClasses("COREN", otherCouncil.value)).not.toBe(COUNCIL_TONE_CREF);
    expect(councilToneClasses("COREN", otherCouncil.value)).toBe(councilToneClasses("COREN", otherCouncil.value));
  });
});

describe("AgendaBoard", () => {
  it("destaca a sessão pública na data informada pelo processo com cor do órgão", () => {
    const html = renderToStaticMarkup(
      <AgendaBoard
        today="2026-12-01"
        initialDate="2026-12-07"
        initialCouncil=""
        councils={[crcCouncil]}
        writable={[]}
        people={[]}
        monthPlans={[]}
        initialView="dia"
        events={[{
          id: "public-session:process-1",
          type: "sessao_publica",
          councilId: crcCouncil.value,
          day: "2026-12-07",
          title: "Sessão pública · 001/2026",
          description: "Aquisição de materiais",
        }]}
      />,
    );

    expect(html).toContain("Sessão pública");
    expect(html).toContain("001/2026");
    expect(html).toContain("CRC");
    expect(html).toContain("border-teal-600");
    expect(html).not.toContain("border-red-600");
  });

  it("mostra cores e siglas de órgãos diferentes na visão conjunta", () => {
    const html = renderToStaticMarkup(
      <AgendaBoard
        today="2026-12-01"
        initialDate="2026-12-07"
        initialCouncil=""
        councils={[crefCouncil, crcCouncil]}
        writable={[]}
        people={[]}
        monthPlans={[]}
        initialView="dia"
        events={[
          {
            id: "e-cref",
            type: "reuniao",
            councilId: crefCouncil.value,
            day: "2026-12-07",
            time: "10:00",
            title: "Reunião CREF",
          },
          {
            id: "e-crc",
            type: "contrato",
            councilId: crcCouncil.value,
            day: "2026-12-07",
            time: "11:00",
            title: "Contrato CRC",
          },
        ]}
      />,
    );

    expect(html).toContain(">CREF<");
    expect(html).toContain(">CRC<");
    expect(html).toContain("border-indigo-600");
    expect(html).toContain("border-teal-600");
  });

  it("mantém a cor do órgão ao filtrar apenas um conselho", () => {
    const html = renderToStaticMarkup(
      <AgendaBoard
        today="2026-12-01"
        initialDate="2026-12-07"
        initialCouncil={crefCouncil.value}
        councils={[crefCouncil, crcCouncil]}
        writable={[]}
        people={[]}
        monthPlans={[]}
        initialView="dia"
        events={[
          {
            id: "e-cref-only",
            type: "compromisso",
            councilId: crefCouncil.value,
            day: "2026-12-07",
            title: "Somente CREF visível",
          },
          {
            id: "e-crc-hidden",
            type: "compromisso",
            councilId: crcCouncil.value,
            day: "2026-12-07",
            title: "CRC filtrado fora",
          },
        ]}
      />,
    );

    expect(html).toContain("Somente CREF visível");
    expect(html).not.toContain("CRC filtrado fora");
    expect(html).toContain(">CREF<");
    expect(html).toContain("border-indigo-600");
    expect(html).not.toContain("border-teal-600");
  });

  it("resume o mês em uma linha por dia e deixa o restante no dia selecionado", () => {
    const html = renderToStaticMarkup(
      <AgendaBoard
        today="2026-12-01"
        initialDate="2026-12-07"
        initialCouncil=""
        councils={[crefCouncil, crcCouncil]}
        writable={[]}
        people={[]}
        monthPlans={[]}
        initialView="mes"
        events={[
          { id: "a", type: "processo", councilId: crefCouncil.value, day: "2026-12-08", title: "Assessoria jurídica em licitações" },
          { id: "b", type: "processo", councilId: crcCouncil.value, day: "2026-12-08", title: "Fornecimento de água encanada" },
          { id: "c", type: "processo", councilId: crcCouncil.value, day: "2026-12-08", title: "Energia elétrica do conselho" },
        ]}
      />,
    );

    expect(html).toContain("Assessoria jurídica em licitações");
    expect(html).toContain("+2 eventos");
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain("Fornecimento de água encanada");
    expect(html).not.toContain("Energia elétrica do conselho");
    expect(html).not.toContain("overflow-hidden");
  });

  it("estiliza prazos sem dia definido com sigla e cor do órgão", () => {
    const html = renderToStaticMarkup(
      <AgendaBoard
        today="2026-12-01"
        initialDate="2026-12-07"
        initialCouncil=""
        councils={[crcCouncil]}
        writable={[]}
        people={[]}
        initialView="mes"
        events={[]}
        monthPlans={[{
          id: "plan-crc",
          month: "2026-12",
          councilId: crcCouncil.value,
          title: "Publicação PCA sem data fixa",
          href: "/solicitacoes/plan-crc",
        }]}
      />,
    );

    expect(html).toContain("Prazos sem dia definido");
    expect(html).toContain("Publicação PCA sem data fixa");
    expect(html).toContain(">CRC<");
    expect(html).toContain("border-teal-600");
  });
});