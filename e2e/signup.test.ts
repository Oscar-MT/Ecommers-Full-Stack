import { test, expect } from "@playwright/test";

import { prisma } from "@/db/prisma.server";

test("signup", async ({ page }) => {
  await page.goto("/");

  const email = `testinoprueba@mail.com`;

  await page.getByRole("link", { name: "Crear una cuenta" }).click();
  await page.getByRole("textbox", { name: "Correo electrónico" }).click();
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill(email);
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
    page.getByRole("link", { name: `Bienvenido ${email}` })
  ).toBeVisible();

  await prisma.user.delete({
    where: {
      email,
    },
  });
});
