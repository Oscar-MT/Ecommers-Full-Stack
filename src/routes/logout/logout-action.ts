import { redirect } from "react-router";

import * as authService from "@/services/auth.service";

export async function action() {
  await authService.logout();
  return redirect("/");
}
