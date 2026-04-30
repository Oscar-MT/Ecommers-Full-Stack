import * as cartService from "@/services/cart.service";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const productId = Number(formData.get("productId"));
  const quantity = Number(formData.get("quantity"));
  const cookies = request.headers.get("cookie") || "";

  try {
    const updateCart = await cartService.updateCartItem(productId, quantity, {
      cookies,
    });

    return Response.json({
      success: true,
      cart: updateCart,
    });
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
