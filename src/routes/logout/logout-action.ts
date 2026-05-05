import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

import { Route } from "../root/+types";

export async function action({ request }: Route.ActionArgs) {
  const cookies = request.headers.get("cookie") || "";
  const { setCookie } = await authService.logout({ cookies });
  return redirect("/", {
    headers: setCookie ? { "Set-Cookie": setCookie } : undefined,
  });
}
