import { describe, expect, it } from "vitest";

import { sum } from "./math";

describe("sum", () => {
  it("suma correctamente dos enteros positivos", () => {
    expect(sum(2, 3)).toBe(5);
  });

  it("mantiene el valor cuando uno de los operandos es cero", () => {
    expect(sum(7, 0)).toBe(7);
  });

  it("suma correctamente un positivo y un negativo", () => {
    expect(sum(10, -4)).toBe(6);
  });

  it("suma correctamente numeros decimales", () => {
    expect(sum(1.5, 2.25)).toBe(3.75);
  });
});
