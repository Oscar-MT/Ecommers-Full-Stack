import { updateProfile } from "@/services/user.service.server";
import { getSession } from "@/sessions.server";

import { Route } from "./+types";

export async function action({ request }: Route.ActionArgs) {
  try {
    // Obtener sesión
    const session = await getSession(request.headers.get("Cookie"));

    const userId = session.get("userId");
    console.log("User ID en action:", userId);
    if (!userId) {
      return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const formData = await request.formData();

    const email = formData.get("email");
    const password = formData.get("password");
    console.log("Datos recibidos en action:", { email, password });
    const input: {
      email?: string;
      password?: string;
    } = {};

    if (typeof email === "string" && email.trim()) {
      input.email = email.trim();
    }

    if (typeof password === "string" && password.trim()) {
      input.password = password.trim();
    }

    if (Object.keys(input).length === 0) {
      return Response.json(
        { error: "No hay datos para actualizar" },
        { status: 400 }
      );
    }

    // Actualizar usuario
    const updatedUser = await updateProfile(userId, input);

    return Response.json({ data: updatedUser }, { status: 200 });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
