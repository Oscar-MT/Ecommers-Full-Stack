import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

export async function clientAction() {
  await authService.logout();
  return redirect("/");
}
