import { ActionFunctionArgs, redirect } from "react-router";

import * as authService from "@/services/auth.service";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    await authService.login(String(email), String(password));
    return redirect("/");
  } catch (error) {
    return Response.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "No se pudo iniciar sesión.",
      },
      { status: 500 }
    );
  }
}
