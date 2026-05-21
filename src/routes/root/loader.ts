import * as authService from "@/services/auth.service.server";
import * as cartService from "@/services/cart.service";
import { getSession } from "@/sessions.server";

import { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs) {
  const cookies = request.headers.get("cookie") || "";
  const session = await getSession(cookies);
  const userId = session.get("userId");
  const user = await authService.getCurrentUser(userId);
  const cart = await cartService.getCart({ cookies });

  return { user, cart };
}
