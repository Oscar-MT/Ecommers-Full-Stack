import * as cartService from "@/services/cart.service";

export async function clientAction() {
  try {
    const clearCart = await cartService.clearCart();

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
