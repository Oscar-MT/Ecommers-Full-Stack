import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

export async function action() {
  try {
    await authService.logout();
    return redirect("/");
  } catch (error) {
    return Response.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "No se pudo cerrar sesión.",
      },
      { status: 500 }
    );
  }
}
