import * as cartService from "@/services/cart.service";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  const cookies = request.headers.get("cookie") || "";
  try {
    const clearCart = await cartService.clearCart({ cookies });

    return Response.json({
      success: true,
      cart: clearCart,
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
