import { redirect } from "react-router";

import * as cartService from "@/services/cart.service.server";
import { createOrder } from "@/services/order.service.server";
import { commitSession, getSession } from "@/sessions.server";

import { Route } from "./+types";

import { CheckoutSchema } from "./index";

export async function action({ request }: Route.ActionArgs) {
  const session = await getSession(request.headers.get("Cookie"));

  const userId = Number(session.get("userId"));
  const cartId = Number(session.get("cartId"));

  const cart = await cartService.getOrCreateCart({ userId, cartId });

  const formData = await request.formData();

  const email = String(formData.get("email") || "");
  const checkoutData = CheckoutSchema.parse(
    Object.fromEntries(formData.entries())
  );

  if (!userId && !email) {
    return { error: "Email es requerido para checkout sin autenticación" };
  }

  try {
    const order = await createOrder(
      userId || null,
      email,
      checkoutData,
      cart?.totals.grandTotal || 0
    );

    session.set("cartId", undefined);

    return redirect(`/order-confirmation/${order.id}`, {
      headers: {
        "Set-Cookie": await commitSession(session),
      },
    });
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "No se pudo iniciar sesión.",
    };
  }
}
