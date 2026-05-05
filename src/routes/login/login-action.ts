import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const cookies = request.headers.get("cookie") || "";
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const { setCookie } = await authService.login(
      String(email),
      String(password),
      { cookies }
    );
    return redirect("/", {
      headers: setCookie ? { "Set-Cookie": setCookie } : undefined,
    });
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "No se pudo iniciar sesión.",
    };
  }
}
