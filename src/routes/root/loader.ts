import * as authService from "@/services/auth.service";

export async function loader() {
  const user = await authService.getCurrentUser();
  return { user };
}
