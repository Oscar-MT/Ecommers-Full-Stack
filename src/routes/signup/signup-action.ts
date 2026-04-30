import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

import { Route } from "./+types";

export async function clientAction({ request }: Route.ClientActionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  try {
    await authService.signup(
      String(email),
      String(password),
      String(confirmPassword)
    );
    return redirect("/");
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "No se pudo crear la cuenta.",
    };
  }
}
