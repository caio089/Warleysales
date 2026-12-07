import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const mocks = vi.hoisted(() => ({
  createSessionClient: vi.fn(),
  getServiceClient: vi.fn(),
  log: vi.fn(),
}));

vi.mock("./session-client", () => ({
  createSessionClient: mocks.createSessionClient,
}));

vi.mock("./client", () => ({
  getServiceClient: mocks.getServiceClient,
}));

vi.mock("@/shared/lib/logger", () => ({
  log: mocks.log,
}));

import { resolveActorFromSession } from "./session";

describe("resolveActorFromSession", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("carrega perfil e vínculos em paralelo e monta o ator autenticado", async () => {
    mocks.createSessionClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "user-1", email: "user@org.gov.br" } },
          error: null,
        }),
      },
    });

    let profileStarted = false;
    let membershipsStarted = false;
    let resolveProfile!: (value: unknown) => void;
    let resolveMemberships!: (value: unknown) => void;

    const from = vi.fn((table: string) => {
      if (table === "profiles") {
        profileStarted = true;
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: () => new Promise((resolve) => { resolveProfile = resolve; }),
            }),
          }),
        };
      }
      membershipsStarted = true;
      return {
        select: () => ({
          eq: () => ({
            returns: () => new Promise((resolve) => { resolveMemberships = resolve; }),
          }),
        }),
      };
    });
    mocks.getServiceClient.mockReturnValue({ from });

    const pending = resolveActorFromSession();
    // Aguarda microtask de createSessionClient + getClaims
    await vi.waitFor(() => {
      expect(profileStarted).toBe(true);
      expect(membershipsStarted).toBe(true);
    });

    resolveProfile({
      data: { full_name: "Maria Silva", is_central_admin: false, is_special_deleter: false, active: true },
      error: null,
    });
    resolveMemberships({
      data: [{ council_id: "council-1", role: "council_manager" }],
      error: null,
    });

    const session = await pending;
    expect(session).toEqual({
      status: "authenticated",
      displayName: "Maria Silva",
      actor: {
        userId: "user-1",
        isCentralAdmin: false,
        isSpecialDeleter: false,
        memberships: [{ councilId: "council-1", role: "council_manager" }],
      },
    });
  });

  it("retorna anonymous quando o perfil está inativo", async () => {
    mocks.createSessionClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "user-2", email: "inactive@org.gov.br" } },
          error: null,
        }),
      },
    });
    mocks.getServiceClient.mockReturnValue({
      from: (table: string) =>
        table === "profiles"
          ? {
              select: () => ({
                eq: () => ({
                  maybeSingle: async () => ({
                    data: { full_name: "Inativo", is_central_admin: false, is_special_deleter: false, active: false },
                    error: null,
                  }),
                }),
              }),
            }
          : {
              select: () => ({
                eq: () => ({
                  returns: async () => ({ data: [], error: null }),
                }),
              }),
            },
    });

    expect(await resolveActorFromSession()).toEqual({ status: "anonymous" });
  });
});
