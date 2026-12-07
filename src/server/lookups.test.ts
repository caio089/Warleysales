import { describe, expect, it, vi } from "vitest";
import { fail, ok } from "@/shared/lib/result";
import { loadLookups } from "./lookups";

vi.mock("server-only", () => ({}));

const context = (materials: unknown) => ({
  actor: {} as never,
  services: {
    councils: { list: vi.fn().mockResolvedValue(ok([])) },
    inventory: { listMaterials: vi.fn().mockResolvedValue(materials) },
  } as never,
});

describe("loadLookups", () => {
  it("retains legitimate empty lookup results", async () => {
    const result = await loadLookups(context(ok([])));

    expect(result).toMatchObject({ ok: true, data: { councils: [], materials: [] } });
  });

  it("propagates required material lookup failures unchanged", async () => {
    const failure = fail("FORBIDDEN", "Sem acesso");
    const result = await loadLookups(context(failure));

    expect(result).toBe(failure);
  });

  it("loads councils and materials in parallel", async () => {
    let councilsStarted = false;
    let materialsStarted = false;
    let resolveCouncils!: (value: unknown) => void;
    let resolveMaterials!: (value: unknown) => void;

    const pending = loadLookups({
      actor: {} as never,
      services: {
        councils: {
          list: vi.fn(() => {
            councilsStarted = true;
            return new Promise((resolve) => { resolveCouncils = resolve; });
          }),
        },
        inventory: {
          listMaterials: vi.fn(() => {
            materialsStarted = true;
            return new Promise((resolve) => { resolveMaterials = resolve; });
          }),
        },
      } as never,
    });

    expect(councilsStarted).toBe(true);
    expect(materialsStarted).toBe(true);

    resolveCouncils(ok([{ id: "c1", acronym: "CR1" }]));
    resolveMaterials(ok([{ id: "m1", code: "MAT-1", name: "Papel A4" }]));

    const result = await pending;
    expect(result).toMatchObject({
      ok: true,
      data: {
        councils: [{ id: "c1", label: "CR1" }],
        councilLabel: { c1: "CR1" },
        materials: [{ id: "m1", label: "MAT-1 — Papel A4" }],
        materialName: { m1: "Papel A4" },
      },
    });
  });
});
