import bcrypt from "bcryptjs";

import { query } from "@/db/index";
import { User } from "@/models/user.model";

export async function updateProfile(
  userId: number,
  input: { email?: string; password?: string }
) {
  const { rows } = await query<User>("SELECT * FROM users WHERE id = $1", [
    userId,
  ]);

  const user = rows[0];

  if (!user) {
    throw new Error("Usuario no existe.");
  }

  if (input.email !== undefined && user.email !== input.email) {
    const { rows: emailRows } = await query(
      "SELECT id FROM users WHERE email = $1",
      [input.email]
    );

    if (emailRows[0]) {
      throw new Error("El nuevo correo electrónico ya está registrado.");
    }
  }

  const setClauses: string[] = [];
  const values: unknown[] = [];

  if (input.email !== undefined && user.email !== input.email) {
    values.push(input.email); //values = ["nuevo_email"]
    setClauses.push(`email = $${values.length}`); // setClauses = ["email = $1"]
  }

  if (input.password) {
    const hashedPassword = await bcrypt.hash(input.password, 10);

    values.push(hashedPassword); //values = ["nuevo_email", "hashed_password"]
    setClauses.push(`password = $${values.length}`); // setClauses = ["email = $1", "password = $2"]
  }

  // No se han proporcionado cambios, devolver el usuario sin actualizar
  if (setClauses.length === 0) {
    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  // Agregar el ID del usuario al final de los valores para la cláusula WHERE
  values.push(user.id);

  // Query actualiza dinámicamente solo los campos que se han modificado
  const { rows: updatedUserRows } = await query<User>(
    `UPDATE users SET ${setClauses.join(", ")} WHERE id = $${
      values.length
    } RETURNING id, email, created_at, updated_at`,
    values
  );

  const updatedUser = updatedUserRows[0];

  // Devolver el usuario actualizado
  return {
    id: updatedUser.id,
    email: updatedUser.email,
    createdAt: updatedUser.createdAt,
    updatedAt: updatedUser.updatedAt,
  };
}
