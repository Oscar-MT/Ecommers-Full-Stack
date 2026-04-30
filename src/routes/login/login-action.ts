import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

import { Route } from "./+types";

export async function clientAction({ request }: Route.ClientActionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    await authService.login(String(email), String(password));
    return redirect("/");
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "No se pudo iniciar sesión.",
    };
  }
}
