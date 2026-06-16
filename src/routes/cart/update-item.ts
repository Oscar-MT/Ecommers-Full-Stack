import * as cartService from "@/services/cart.service.server";
import { commitSession, getSession } from "@/sessions.server";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const productId = Number(formData.get("productId"));
  const quantity = Number(formData.get("quantity"));

  const session = await getSession(request.headers.get("Cookie"));
  const userId = session.get("userId");
  const cartId = session.get("cartId");

  try {
    const updateCart = await cartService.updateCartItem({
      userId,
      cartId,
      productId,
      quantity,
    });

    // si el cartId de la sesion no estaba seteado, actualizar la sesion
    if (updateCart?.id && !cartId) {
      session.set("cartId", updateCart.id);
    }

    return Response.json(
      {
        success: true,
        cart: updateCart,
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
            : "No se pudo actualizar el carrito.",
      },
      { status: 500 }
    );
  }
}
