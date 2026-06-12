import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await page.getByRole("menuitem", { name: "Polos" }).click();
  await page.getByRole("link", { name: "Polo JavaScript Polo" }).click();
  await page.getByRole("button", { name: "Agregar al Carrito" }).click();
  await page.getByRole("link", { name: "Carrito de compras" }).click();
  await page.getByRole("link", { name: "Continuar Compra" }).click();
  await page.getByRole("textbox", { name: "Correo electrónico" }).click();
  await page
    .getByRole("textbox", { name: "Correo electrónico" })
    .fill("testino@mail.com");
  await page.getByRole("textbox", { name: "Nombre" }).click();
  await page.getByRole("textbox", { name: "Nombre" }).fill("Testino");
  await page.getByRole("textbox", { name: "Apellido" }).click();
  await page.getByRole("textbox", { name: "Apellido" }).fill("Testino");
  await page.getByRole("textbox", { name: "Compañia" }).click();
  await page.getByRole("textbox", { name: "Compañia" }).fill("Codeable");
  await page.getByRole("textbox", { name: "Dirección" }).click();
  await page.getByRole("textbox", { name: "Dirección" }).fill("Av.1");
  await page.getByRole("textbox", { name: "Ciudad" }).click();
  await page.getByRole("textbox", { name: "Ciudad" }).fill("Arequipa");
  await page.getByLabel("País").selectOption("PE");
  await page.getByRole("textbox", { name: "Provincia/Estado" }).click();
  await page
    .getByRole("textbox", { name: "Provincia/Estado" })
    .fill("Arequipa");
  await page.getByRole("textbox", { name: "Código Postal" }).click();
  await page.getByRole("textbox", { name: "Código Postal" }).fill("04000");
  await page.getByRole("textbox", { name: "Teléfono" }).click();
  await page.getByRole("textbox", { name: "Teléfono" }).fill("+51999999999");
  await page.getByRole("button", { name: "Confirmar Orden" }).click();
  await expect(
    page.getByRole("heading", { name: "¡Muchas gracias por tu compra!" })
  ).toBeVisible();
});
