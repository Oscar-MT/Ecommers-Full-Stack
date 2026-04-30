import * as cartService from "@/services/cart.service";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const productId = formData.get("productId");
  const cookies = request.headers.get("cookie") || "";

  try {
    const updatedCart = await cartService.removeCartItem(Number(productId), {
      cookies,
    });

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
