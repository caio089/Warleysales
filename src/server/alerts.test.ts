import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Actor } from "@/shared/lib/authz/policy";

vi.mock("server-only", () => ({}));

const mocks = vi.hoisted(() => ({
  isSupabaseConfigured: vi.fn(),
  getServiceClient: vi.fn(),
  log: vi.fn(),
}));

vi.mock("./supabase/config", () => ({
  isSupabaseConfigured: mocks.isSupabaseConfigured,
}));

vi.mock("./supabase/client", () => ({
  getServiceClient: mocks.getServiceClient,
}));

vi.mock("@/shared/lib/logger", () => ({
  log: mocks.log,
}));

import { countUnreadAlerts, resolveReadableAlertTargets } from "./alerts";

const ATA_ID_ALLOWED = "123e4567-e89b-42d3-a456-426614174000";
const ATA_ID_FORBIDDEN = "123e4567-e89b-42d3-a456-426614174001";
const CONTRACT_ID_ALLOWED = "123e4567-e89b-42d3-a456-426614174002";

const councilActor: Actor = {
  userId: "user-1",
  isCentralAdmin: false,
  isSpecialDeleter: false,
  memberships: [{ councilId: "council-a", role: "council_manager" }],
};

describe("server/alerts", () => {
  const originalKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-key";
    mocks.isSupabaseConfigured.mockReturnValue(true);
  });

  afterEach(() => {
    if (originalKey === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = originalKey;
  });

  it("conta notificações não lidas usando HEAD + count sem trafegar linhas", async () => {
    const is = vi.fn().mockResolvedValue({ count: 4, error: null });
    const eq = vi.fn().mockReturnValue({ is });
    const select = vi.fn().mockReturnValue({ eq });
    const from = vi.fn().mockReturnValue({ select });
    mocks.getServiceClient.mockReturnValue({ from });

    const unread = await countUnreadAlerts("user-1");

    expect(unread).toBe(4);
    expect(from).toHaveBeenCalledWith("notifications");
    expect(select).toHaveBeenCalledWith("id", { count: "exact", head: true });
    expect(eq).toHaveBeenCalledWith("recipient_id", "user-1");
    expect(is).toHaveBeenCalledWith("read_at", null);
  });

  it("retorna 0 sem lançar exceção quando Supabase não está configurado ou falha", async () => {
    mocks.isSupabaseConfigured.mockReturnValue(false);
    expect(await countUnreadAlerts("user-1")).toBe(0);

    mocks.isSupabaseConfigured.mockReturnValue(true);
    mocks.getServiceClient.mockReturnValue({
      from: () => ({
        select: () => ({
          eq: () => ({
            is: async () => ({ count: null, error: { message: "db offline" } }),
          }),
        }),
      }),
    });
    expect(await countUnreadAlerts("user-2")).toBe(0);
    expect(mocks.log).toHaveBeenCalledWith("error", "notifications.count_unread_failed", { message: "db offline" });
  });

  it("resolve destinos em lote respeitando isolamento por órgão (council.read)", async () => {
    const from = vi.fn((table: string) => ({
      select: vi.fn().mockReturnValue({
        in: vi.fn().mockReturnValue({
          returns: vi.fn().mockResolvedValue(
            table === "price_registration_atas"
              ? {
                  data: [
                    { id: ATA_ID_ALLOWED, council_id: "council-a" },
                    { id: ATA_ID_FORBIDDEN, council_id: "council-b" },
                  ],
                  error: null,
                }
              : {
                  data: [{ id: CONTRACT_ID_ALLOWED, council_id: "council-a" }],
                  error: null,
                },
          ),
        }),
      }),
    }));
    mocks.getServiceClient.mockReturnValue({ from });

    const targets = await resolveReadableAlertTargets(councilActor, [
      { entityType: "ata", entityId: ATA_ID_ALLOWED },
      { entityType: "ata", entityId: ATA_ID_ALLOWED }, // duplicado: deve consultar uma única vez
      { entityType: "ata", entityId: ATA_ID_FORBIDDEN },
      { entityType: "contract", entityId: CONTRACT_ID_ALLOWED },
      { entityType: "ata", entityId: "id-invalido" },
    ]);

    expect(from).toHaveBeenCalledTimes(2);
    expect(targets.has(`ata:${ATA_ID_ALLOWED}`)).toBe(true);
    expect(targets.has(`ata:${ATA_ID_FORBIDDEN}`)).toBe(false);
    expect(targets.has(`contract:${CONTRACT_ID_ALLOWED}`)).toBe(true);
  });

  it("não executa nenhuma consulta quando não há referências válidas", async () => {
    const targets = await resolveReadableAlertTargets(councilActor, [
      { entityType: "ata", entityId: "not-a-uuid" },
    ]);
    expect(targets.size).toBe(0);
    expect(mocks.getServiceClient).not.toHaveBeenCalled();
  });
});
