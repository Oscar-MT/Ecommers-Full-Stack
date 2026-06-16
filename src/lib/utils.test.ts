import { describe, expect, it } from "vitest";

import { formatPrice } from "./utils";

describe("formatPrice", () => {
  it("formatea el monto en centavos como moneda PEN", () => {
    expect(formatPrice(0)).toBe("S/ 0");
  });

  it("no muestra decimales cuando el monto es exacto", () => {
    expect(formatPrice(100)).toBe("S/ 1");
  });

  it("muestra hasta dos decimales cuando son necesarios", () => {
    expect(formatPrice(105)).toBe("S/ 1.05");
  });

  it("incluye separadores de miles", () => {
    expect(formatPrice(123456789)).toBe("S/ 1,234,567.89");
  });

  it("formatea correctamente montos negativos", () => {
    expect(formatPrice(-150)).toBe("-S/ 1.5");
  });

  it("reemplaza espacios no separables por espacios normales", () => {
    const result = formatPrice(999999);

    expect(result).not.toMatch(/\u00A0|\u202F/);
  });
});
