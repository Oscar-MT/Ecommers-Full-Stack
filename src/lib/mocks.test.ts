import { expect, test, vi } from "vitest";

import { getUser, getProduct } from "./db";

vi.mock(import("./db"), () => ({
  getUser: vi.fn(),
  getProduct: vi.fn(),
}));

test("mock a module", () => {
  vi.mocked(getUser).mockReturnValue({ name: "Alice" });
  vi.mocked(getProduct).mockReturnValue({
    name: "Mocked Product",
    priceInCents: 999,
  });

  const user = getUser(1);
  expect(user.name).toBe("Alice");
  expect(getUser).toHaveBeenCalledWith(1);

  const product = getProduct(1);
  expect(getProduct).toHaveBeenCalledWith(1);
  expect(product.name).toBe("Mocked Product");
  expect(product.priceInCents).toBe(999);
});
