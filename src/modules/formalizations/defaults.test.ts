import { describe, expect, it } from "vitest";
import { formalizationDraft } from "./defaults";

describe("rascunho da formalização", () => {
  it("puxa ata vigente, fornecedor e sessão pública", () => {
    expect(formalizationDraft({
      contractingMode: "registro_precos",
      publicSessionDate: "2027-03-15",
      atas: [
        { number: "ARP 1", status: "Vencida", supplierName: "Antigo" },
        { number: "ARP 2", status: "Vigente", supplierName: "Papelaria" },
      ],
      contracts: [{ number: "CTR 9", supplierName: "Outro", value: 10 }],
    })).toEqual({
      supplierName: "Papelaria",
      auctionDate: "2027-03-15",
      instrumentType: "ata",
      instrumentNumber: "ARP 2",
    });
  });

  it("em processo só contrato usa o número e o fornecedor do contrato", () => {
    expect(formalizationDraft({
      contractingMode: "contrato",
      atas: [],
      contracts: [{ number: "CTR 3", supplierName: "Gráfica" }],
    })).toMatchObject({
      supplierName: "Gráfica",
      instrumentType: "contrato",
      instrumentNumber: "CTR 3",
      auctionDate: "",
    });
  });
});
