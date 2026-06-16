import bcrypt from "bcryptjs";

import { prisma } from "@/db/prisma.server";
import { User } from "@/models/user.model";

const INVALID_CREDENTIALS_ERROR = "Email o contraseña incorrectos.";

const publicUserSelect = {
  id: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function getCurrentUser(
  userId: number | undefined
): Promise<User | null> {
  if (!userId) {
    return null;
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: publicUserSelect,
    });

    console.log("[auth.service] Current user loaded with Prisma", {
      userId,
      found: Boolean(user),
    });

    return user;
  } catch (error) {
    console.error("[auth.service] Error loading current user with Prisma", {
      userId,
      error,
    });
    throw new Error("Error al obtener el usuario actual");
  }
}

export async function login(email: string, password: string): Promise<User> {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error(INVALID_CREDENTIALS_ERROR);
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      throw new Error(INVALID_CREDENTIALS_ERROR);
    }

    console.log("[auth.service] User logged in with Prisma", {
      userId: user.id,
      email: user.email,
    });

    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  } catch (error) {
    console.error("[auth.service] Error logging in with Prisma", {
      email,
      error,
    });

    if (error instanceof Error) {
      throw error;
    }

    throw new Error(INVALID_CREDENTIALS_ERROR);
  }
}

export async function signup(email: string, password: string): Promise<User> {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      throw new Error("El correo electrónico ya está registrado.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
      select: publicUserSelect,
    });

    console.log("[auth.service] User signed up with Prisma", {
      userId: newUser.id,
      email: newUser.email,
    });

    return newUser;
  } catch (error) {
    console.error("[auth.service] Error signing up with Prisma", {
      email,
      error,
    });

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Error al registrar el usuario");
  }
}
