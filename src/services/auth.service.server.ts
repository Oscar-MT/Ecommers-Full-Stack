import bcrypt from "bcryptjs";

import { query } from "@/db/index";
import { User } from "@/models/user.model";


const INVALID_CREDENTIALS_ERROR = "Email o contraseña incorrectos.";

type UserWithPassword = User & {
  password: string;
};

export async function getCurrentUser(
  userId: number | undefined
): Promise<User | null> {
  if (!userId) {
    return null;
  }

  const { rows } = await query<User>(
    "SELECT id, email, created_at, updated_at FROM users WHERE id = $1",
    [userId]
  );

  return rows[0] ?? null;
}

export async function login(email: string, password: string): Promise<User> {
  const { rows } = await query<UserWithPassword>(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  const user = rows[0];

  if (!user) {
    throw new Error(INVALID_CREDENTIALS_ERROR);
  }

  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    throw new Error(INVALID_CREDENTIALS_ERROR);
  }

  return removePassword(user);
}

export async function signup(email: string, password: string): Promise<User> {
  const { rows } = await query("SELECT id FROM users WHERE email = $1", [
    email,
  ]);

  if (rows[0]) {
    throw new Error("El correo electrónico ya está registrado.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await query<User>(
    "INSERT INTO users (email,password) VALUES ($1,$2) RETURNING id, email, created_at, updated_at",
    [email, hashedPassword]
  );

  return newUser.rows[0];
}

function removePassword(user: UserWithPassword): User {
  const { password: _password, ...safeUser } = user;

  return safeUser;
}
