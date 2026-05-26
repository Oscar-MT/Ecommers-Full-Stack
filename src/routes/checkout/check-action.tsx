import { redirect } from "react-router";

import { createOrder } from "@/services/order.service.server";
import { commitSession, getSession } from "@/sessions.server";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  if (request.method !== "POST") {
    return { error: "Metodo no permitido" };
  }

  const formData = await request.formData();
  const session = await getSession(request.headers.get("Cookie"));
  const userId = Number(session.get("userId"));
  const cartId = Number(session.get("cartId"));

  if (!cartId) {
    return { error: "Carrito no encontrado" };
  }

  const email = String(formData.get("email") || "");

  if (!userId && !email) {
    return { error: "Email es requerido para checkout sin autenticación" };
  }

  try {
    const shippingInfo = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      company: formData.get("company") || null,
      address: formData.get("address"),
      city: formData.get("city"),
      country: formData.get("country"),
      state: formData.get("state"),
      postalCode: formData.get("postalCode"),
      phone: formData.get("phone"),
    };

    const order = await createOrder({ userId, cartId, email, shippingInfo });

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
