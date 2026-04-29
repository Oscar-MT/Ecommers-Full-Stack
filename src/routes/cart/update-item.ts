import { type ActionFunctionArgs } from "react-router";

import * as cartService from "@/services/cart.service";

export async function clientAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const productId = Number(formData.get("productId"));
  const quantity = Number(formData.get("quantity"));

  try {
    const updateCart = await cartService.updateCartItem(productId, quantity);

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
