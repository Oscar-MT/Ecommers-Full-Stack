import { redirect } from "react-router";

import * as authService from "@/services/auth.service.server";
import { commitSession, getSession } from "@/sessions.server";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const user = await authService.signup(String(email), String(password));
    const session = await getSession(request.headers.get("Cookie"));

    session.set("userId", user.id);

    return redirect("/", {
      headers: {
        "Set-Cookie": await commitSession(session),
      },
    });
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "No se pudo crear la cuenta.",
    };
  }
}
