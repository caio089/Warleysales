import type { InstrumentType } from "./domain/formalization";
import { needsAta, type ProcessContractingMode } from "@/modules/processes/contracting-mode";

export interface FormalizationSource {
  number: string;
  supplierName?: string | null;
  status?: string;
  value?: number;
}

/** O que a formalização já pode mostrar sem pedir de novo. */
export function formalizationDraft(input: {
  contractingMode: ProcessContractingMode | null;
  publicSessionDate?: string | null;
  atas: readonly FormalizationSource[];
  contracts: readonly FormalizationSource[];
}): {
  supplierName: string;
  auctionDate: string;
  instrumentType: InstrumentType;
  instrumentNumber: string;
} {
  const ata = input.atas.find((item) => item.status === "Vigente") ?? input.atas[0];
  const contract = input.contracts[0];
  const contractOnly = !needsAta(input.contractingMode);
  const instrument = contractOnly ? contract ?? ata : ata ?? contract;
  const instrumentType: InstrumentType = contractOnly && contract ? "contrato" : ata ? "ata" : "contrato";
  const supplierName = (contractOnly ? contract?.supplierName : ata?.supplierName) || contract?.supplierName || ata?.supplierName || "";
  return {
    supplierName,
    auctionDate: input.publicSessionDate ?? "",
    instrumentType,
    instrumentNumber: instrument?.number ?? "",
  };
}
