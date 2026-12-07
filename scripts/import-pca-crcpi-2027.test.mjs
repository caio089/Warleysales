import { describe, expect, it } from "vitest";
import { plannedDate } from "./import-pca-crcpi-2027.mjs";

describe("plannedDate", () => {
  it("usa o primeiro dia do mês informado pelo PCA", () => {
    expect(plannedDate(new Date("2027-07-01T03:00:00.000Z"))).toBe("01/07/2027");
    expect(plannedDate("out.-27")).toBe("01/10/2027");
  });

  it("mantém ausências como não informadas", () => {
    expect(plannedDate("")).toBe("Não informado");
  });
});
