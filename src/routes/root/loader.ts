import * as authService from "@/services/auth.service.server";
import * as cartService from "@/services/cart.service.server";
import { getSession } from "@/sessions.server";

import { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get("Cookie"));

  const userId = session.get("userId");
  const cartId = session.get("cartId");

  let user = null;
  if (userId) {
    user = await authService.getCurrentUser(userId);
  }

  let cart = null;
  if (userId || cartId) {
    cart = await cartService.getOrCreateCart({ userId, cartId });
  }

  return { user, cart };
}
