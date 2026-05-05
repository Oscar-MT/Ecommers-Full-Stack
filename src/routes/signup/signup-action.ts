import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  const cookies = request.headers.get("cookie") || "";

  try {
    const { setCookie } = await authService.signup(
      String(email),
      String(password),
      String(confirmPassword),
      { cookies }
    );
    return redirect("/", {
      headers: setCookie ? { "Set-Cookie": setCookie } : undefined,
    });
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "No se pudo crear la cuenta.",
    };
  }
}
