import { ActionFunctionArgs } from "react-router";

import * as cartService from "@/services/cart.service";

export async function clientAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const productId = formData.get("productId");

  try {
    const updatedCart = await cartService.removeCartItem(Number(productId));

    return Response.json({
      success: true,
      cart: updatedCart,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudo eliminar el item del carrito",
      },
      {
        status: 500,
      }
    );
  }
}
