import { test, expect } from "@playwright/test";

test("signup", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Crear una cuenta" }).click();
  await page.getByRole("textbox", { name: "Correo electrónico" }).click();
  await page
    .getByRole("textbox", { name: "Correo electrónico" })
    .fill("testinoprueba@mail.com");
  await page.getByRole("textbox", { name: "Contraseña", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Contraseña", exact: true })
    .fill("123456");
  await page.getByRole("textbox", { name: "Confirmar contraseña" }).click();
  await page
    .getByRole("textbox", { name: "Confirmar contraseña" })
    .fill("123456");
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await expect(
    page.getByRole("link", { name: "Bienvenido testinoprueba@mail" })
  ).toBeVisible();
});
