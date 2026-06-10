import bcrypt from "bcryptjs";

import { prisma } from "@/db/prisma.server";
import { User } from "@/models/user.model";

const publicUserSelect = {
  id: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function updateProfile(
  userId: number,
  input: { email?: string; password?: string }
): Promise<User> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: publicUserSelect,
    });

    if (!user) {
      throw new Error("Usuario no existe.");
    }

    const data: { email?: string; password?: string } = {};
    const changedFields: string[] = [];

    if (input.email !== undefined && user.email !== input.email) {
      const existingUser = await prisma.user.findUnique({
        where: { email: input.email },
        select: { id: true },
      });

      if (existingUser) {
        throw new Error("El nuevo correo electrónico ya está registrado.");
      }

      data.email = input.email;
      changedFields.push("email");
    }

    if (input.password) {
      data.password = await bcrypt.hash(input.password, 10);
      changedFields.push("password");
    }

    if (changedFields.length === 0) {
      console.log("[user.service] User profile loaded with Prisma", {
        userId,
        changedFields,
      });

      return user;
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data,
      select: publicUserSelect,
    });

    console.log("[user.service] User profile updated with Prisma", {
      userId,
      changedFields,
    });

    return updatedUser;
  } catch (error) {
    console.error("[user.service] Error updating user profile with Prisma", {
      userId,
      attemptedFields: Object.keys(input),
      error,
    });

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Error al actualizar el perfil");
  }
}
