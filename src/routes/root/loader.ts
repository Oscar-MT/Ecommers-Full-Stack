import * as authService from "@/services/auth.service";
import * as cartService from "@/services/cart.service";

import { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs) {
  const cookies = request.headers.get("cookie") || "";
  const user = await authService.getCurrentUser({ cookies });
  const cart = await cartService.getCart({ cookies });

  return { user, cart };
}
