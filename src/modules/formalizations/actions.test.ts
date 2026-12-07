import { describe, expect, it, vi, beforeEach } from "vitest";

const mockRunAction = vi.fn();
vi.mock("@/server/action-runner", () => ({
  runAction: (...args: unknown[]) => mockRunAction(...args),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

import {
  submitFormalizationFormAction,
  homologateFormalizationAction,
  rejectFormalizationAction,
} from "./actions";

describe("formalizations actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("submitFormalizationFormAction", () => {
    it("extrai valores e executa o serviço de submissão", async () => {
      mockRunAction.mockResolvedValueOnce({
        status: "success",
        message: "Formalização submetida com sucesso.",
        data: { id: "form-1" },
      });

      const fd = new FormData();
      fd.set("processId", "proc-1");
      fd.set("councilId", "council-a");
      fd.set("supplierId", "sup-1");
      fd.set("instrumentType", "contrato");
      fd.set("instrumentNumber", "CTR 10/2026");
      fd.set("estimatedValue", "150.000,50");
      fd.set("contractedValue", "120.000,00");
      fd.set("requestId", "req-1");

      const res = await submitFormalizationFormAction({ status: "idle" }, fd);
      expect(res.status).toBe("success");
      expect(mockRunAction).toHaveBeenCalled();

      // Test runner callback
      const callback = mockRunAction.mock.calls[0][0];
      const mockServices = {
        atas: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ ata: { processId: "proc-1" } }] }) },
        contracts: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ contract: { processId: "proc-1" } }] }) },
        formalizations: {
          submit: vi.fn().mockResolvedValue({ ok: true, data: {} }),
        },
      };
      await callback({ services: mockServices, actor: { userId: "user-1" } });

      expect(mockServices.formalizations.submit).toHaveBeenCalledWith(
        { userId: "user-1" },
        expect.objectContaining({
          processId: "proc-1",
          councilId: "council-a",
          supplierId: "sup-1",
          instrumentType: "contrato",
          instrumentNumber: "CTR 10/2026",
          estimatedValue: 150000.5,
          contractedValue: 120000,
          requestId: "req-1",
        }),
      );
    });

    it("permite formalizar processo somente contrato sem exigir ata", async () => {
      mockRunAction.mockResolvedValueOnce({
        status: "success",
        message: "Formalização registrada.",
        data: { id: "form-2" },
      });

      const fd = new FormData();
      fd.set("processId", "proc-contrato");
      fd.set("councilId", "council-a");
      fd.set("supplierId", "sup-1");
      fd.set("instrumentType", "contrato");
      fd.set("instrumentNumber", "CTR 99/2026");
      fd.set("estimatedValue", "50.000,00");
      fd.set("contractedValue", "45.000,00");

      await submitFormalizationFormAction({ status: "idle" }, fd);
      const callback = mockRunAction.mock.calls[0][0];
      const mockServices = {
        processes: {
          get: vi.fn().mockResolvedValue({
            ok: true,
            data: { process: { id: "proc-contrato", councilId: "council-a", contractingMode: "contrato", publicSessionDate: null } },
          }),
        },
        atas: { list: vi.fn().mockResolvedValue({ ok: true, data: [] }) },
        contracts: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ contract: { processId: "proc-contrato" } }] }) },
        formalizations: { submit: vi.fn().mockResolvedValue({ ok: true, data: { status: "aguardando_homologacao" } }) },
      };

      const outcome = await callback({ services: mockServices, actor: { userId: "user-1", isCentralAdmin: false, memberships: [] } });
      expect(outcome.ok).toBe(true);
      expect(mockServices.atas.list).not.toHaveBeenCalled();
      expect(mockServices.formalizations.submit).toHaveBeenCalled();
    });

    it("bloqueia processo registro de preços sem ata vinculada", async () => {
      mockRunAction.mockResolvedValueOnce({ status: "error", message: "Erro" });

      const fd = new FormData();
      fd.set("processId", "proc-rp");
      fd.set("councilId", "council-a");
      fd.set("supplierId", "sup-1");
      fd.set("estimatedValue", "50.000,00");
      fd.set("contractedValue", "45.000,00");

      await submitFormalizationFormAction({ status: "idle" }, fd);
      const callback = mockRunAction.mock.calls[0][0];
      const mockServices = {
        processes: {
          get: vi.fn().mockResolvedValue({
            ok: true,
            data: { process: { id: "proc-rp", councilId: "council-a", contractingMode: "registro_precos", publicSessionDate: null } },
          }),
        },
        atas: { list: vi.fn().mockResolvedValue({ ok: true, data: [] }) },
        contracts: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ contract: { processId: "proc-rp" } }] }) },
        formalizations: { submit: vi.fn() },
      };

      const outcome = await callback({ services: mockServices, actor: { userId: "user-1", isCentralAdmin: false, memberships: [] } });
      expect(outcome.ok).toBe(false);
      expect(outcome.code).toBe("VALIDATION");
      expect(mockServices.formalizations.submit).not.toHaveBeenCalled();
    });

    it("sincroniza a data do pregão para a sessão pública do processo quando ainda não informada", async () => {
      mockRunAction.mockResolvedValueOnce({ status: "success", message: "OK", data: { id: "form-3" } });

      const fd = new FormData();
      fd.set("processId", "proc-sync");
      fd.set("councilId", "council-a");
      fd.set("supplierId", "sup-1");
      fd.set("auctionDate", "2026-12-20");
      fd.set("estimatedValue", "10.000,00");
      fd.set("contractedValue", "8.000,00");

      await submitFormalizationFormAction({ status: "idle" }, fd);
      const callback = mockRunAction.mock.calls[0][0];
      const setPublicSessionDate = vi.fn().mockResolvedValue({ ok: true, data: {} });
      const mockServices = {
        processes: {
          get: vi.fn().mockResolvedValue({
            ok: true,
            data: { process: { id: "proc-sync", councilId: "council-a", contractingMode: "contrato", publicSessionDate: null } },
          }),
          setPublicSessionDate,
        },
        atas: { list: vi.fn().mockResolvedValue({ ok: true, data: [] }) },
        contracts: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ contract: { processId: "proc-sync" } }] }) },
        formalizations: { submit: vi.fn().mockResolvedValue({ ok: true, data: { status: "aguardando_homologacao" } }) },
      };

      await callback({
        services: mockServices,
        actor: { userId: "user-1", isCentralAdmin: false, isSpecialDeleter: false, memberships: [{ councilId: "council-a", role: "council_operator" }] },
      });
      expect(setPublicSessionDate).toHaveBeenCalledWith(
        expect.anything(),
        { processId: "proc-sync", publicSessionDate: "2026-12-20" },
      );
    });

    it("não sobrescreve a sessão pública do processo quando já preenchida", async () => {
      mockRunAction.mockResolvedValueOnce({ status: "success", message: "OK", data: { id: "form-4" } });

      const fd = new FormData();
      fd.set("processId", "proc-keep");
      fd.set("councilId", "council-a");
      fd.set("supplierId", "sup-1");
      fd.set("auctionDate", "2026-12-20");
      fd.set("estimatedValue", "10.000,00");
      fd.set("contractedValue", "8.000,00");

      await submitFormalizationFormAction({ status: "idle" }, fd);
      const callback = mockRunAction.mock.calls[0][0];
      const setPublicSessionDate = vi.fn().mockResolvedValue({ ok: true, data: {} });
      const mockServices = {
        processes: {
          get: vi.fn().mockResolvedValue({
            ok: true,
            data: { process: { id: "proc-keep", councilId: "council-a", contractingMode: "contrato", publicSessionDate: "2026-12-10" } },
          }),
          setPublicSessionDate,
        },
        atas: { list: vi.fn().mockResolvedValue({ ok: true, data: [] }) },
        contracts: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ contract: { processId: "proc-keep" } }] }) },
        formalizations: { submit: vi.fn().mockResolvedValue({ ok: true, data: { status: "aguardando_homologacao" } }) },
      };

      await callback({
        services: mockServices,
        actor: { userId: "user-1", isCentralAdmin: false, isSpecialDeleter: false, memberships: [{ councilId: "council-a", role: "council_operator" }] },
      });
      expect(setPublicSessionDate).not.toHaveBeenCalled();
    });
  });

  describe("homologateFormalizationAction", () => {
    it("extrai parâmetros e invoca homologação", async () => {
      mockRunAction.mockResolvedValueOnce({
        status: "success",
        message: "Formalização homologada e estoque liberado com sucesso.",
      });

      const fd = new FormData();
      fd.set("processId", "proc-1");
      fd.set("note", "Homologado com louvor");

      const res = await homologateFormalizationAction({ status: "idle" }, fd);
      expect(res.status).toBe("success");
      expect(mockRunAction).toHaveBeenCalled();

      const callback = mockRunAction.mock.calls[0][0];
      const mockServices = {
        atas: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ ata: { processId: "proc-1" } }] }) },
        contracts: { list: vi.fn().mockResolvedValue({ ok: true, data: [{ contract: { processId: "proc-1" } }] }) },
        formalizations: {
          getByProcess: vi.fn().mockResolvedValue({ ok: true, data: null }),
          homologate: vi.fn().mockResolvedValue({ ok: true, data: {} }),
        },
      };
      await callback({ services: mockServices, actor: { userId: "warley" } });

      expect(mockServices.formalizations.homologate).toHaveBeenCalledWith(
        { userId: "warley" },
        {
          processId: "proc-1",
          note: "Homologado com louvor",
        },
      );
    });
  });

  describe("rejectFormalizationAction", () => {
    it("extrai parâmetros e invoca rejeição", async () => {
      mockRunAction.mockResolvedValueOnce({
        status: "success",
        message: "Formalização rejeitada.",
      });

      const fd = new FormData();
      fd.set("processId", "proc-1");
      fd.set("note", "Preço superfaturado");

      const res = await rejectFormalizationAction({ status: "idle" }, fd);
      expect(res.status).toBe("success");
      expect(mockRunAction).toHaveBeenCalled();

      const callback = mockRunAction.mock.calls[0][0];
      const mockServices = {
        formalizations: {
          reject: vi.fn().mockResolvedValue({ ok: true, data: {} }),
        },
      };
      await callback({ services: mockServices, actor: { userId: "warley" } });

      expect(mockServices.formalizations.reject).toHaveBeenCalledWith(
        { userId: "warley" },
        {
          processId: "proc-1",
          note: "Preço superfaturado",
        },
      );
    });
  });
});
