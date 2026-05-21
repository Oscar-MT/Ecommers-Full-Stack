import * as cartService from "@/services/cart.service.server";
import { getSession, commitSession } from "@/sessions.server";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  const userId = session.get("userId");
  const cartId = session.get("cartId");

  try {
    const clearCart = await cartService.clearCart({
      userId,
      cartId,
    });

    if (clearCart?.id && !cartId) {
      session.set("cartId", clearCart.id);
    }

    return Response.json(
      {
        success: true,
        cart: clearCart,
      },
      { headers: { "Set-Cookie": await commitSession(session) } }
    );
  } catch (error) {
    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudo vaciar el carrito",
      },
      {
        status: 500,
      }
    );
  }
}
