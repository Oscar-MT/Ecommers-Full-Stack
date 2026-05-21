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

  if (input.email && user.email !== input.email) {
    const { rows: emailRows } = await query(
      "SELECT id FROM users WHERE email = $1",
      [input.email]
    );

    if (emailRows[0]) {
      throw new Error("El nuevo correo electrónico ya está registrado.");
    }
  }

  let hashedPassword;

  if (input.password) {
    hashedPassword = await bcrypt.hash(input.password, 10);
  }

  const { rows: updatedUserRows } = await query<User>(
    "UPDATE users SET email = $1, password = $2 WHERE id = $3",
    [input.email, hashedPassword, user.id]
  );

  const updatedUser = updatedUserRows[0];

  return {
    id: updatedUser.id,
    email: updatedUser.email,
    createdAt: updatedUser.createdAt,
    updatedAt: updatedUser.updatedAt,
  };
}
