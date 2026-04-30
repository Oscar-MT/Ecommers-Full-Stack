import * as authService from "@/services/auth.service";
import * as cartService from "@/services/cart.service";

export async function loader() {
  const user = await authService.getCurrentUser();
  const cart = await cartService.getCart();

  return { user, cart };
}
