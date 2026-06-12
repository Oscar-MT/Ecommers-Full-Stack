import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { prisma } from "@/db/prisma.server";

import { getCurrentUser, login, signup } from "./auth.service.server";

import type { MockedFunction } from "vitest";

vi.mock("bcryptjs", () => ({
  default: {
    compare: vi.fn(),
    hash: vi.fn(),
  },
}));

vi.mock("@/db/prisma.server", () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}));

const mockedFindUnique = vi.mocked(prisma.user.findUnique);
const mockedCreate = vi.mocked(prisma.user.create);
const mockedCompare = bcrypt.compare as unknown as MockedFunction<
  (password: string, hash: string) => Promise<boolean>
>;
const mockedHash = bcrypt.hash as unknown as MockedFunction<
  (password: string, salt: number) => Promise<string>
>;

const now = new Date("2026-06-11T10:00:00.000Z");

const userPublic = {
  id: 1,
  email: "ana@example.com",
  createdAt: now,
  updatedAt: now,
};

const userWithPassword = {
  ...userPublic,
  password: "hashed-password",
};

describe("auth.service.server", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getCurrentUser", () => {
    it("retorna null si no recibe userId", async () => {
      const result = await getCurrentUser(undefined);

      expect(result).toBeNull();
      expect(mockedFindUnique).not.toHaveBeenCalled();
    });

    it("retorna el usuario público cuando existe", async () => {
      mockedFindUnique.mockResolvedValueOnce(userPublic as never);

      const result = await getCurrentUser(1);

      expect(result).toEqual(userPublic);
      expect(mockedFindUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        select: {
          id: true,
          email: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    });

    it("lanza un error genérico si Prisma falla", async () => {
      mockedFindUnique.mockRejectedValueOnce(new Error("DB down"));

      await expect(getCurrentUser(1)).rejects.toThrow(
        "Error al obtener el usuario actual"
      );
    });
  });

  describe("login", () => {
    it("falla con credenciales inválidas cuando el email no existe", async () => {
      mockedFindUnique.mockResolvedValueOnce(null);

      await expect(login("ana@example.com", "secret")).rejects.toThrow(
        "Email o contraseña incorrectos."
      );
      expect(mockedCompare).not.toHaveBeenCalled();
    });

    it("falla con credenciales inválidas cuando la contraseña no coincide", async () => {
      mockedFindUnique.mockResolvedValueOnce(userWithPassword as never);
      mockedCompare.mockResolvedValueOnce(false);

      await expect(login("ana@example.com", "secret")).rejects.toThrow(
        "Email o contraseña incorrectos."
      );
      expect(mockedCompare).toHaveBeenCalledWith("secret", "hashed-password");
    });

    it("retorna solo datos públicos cuando las credenciales son válidas", async () => {
      mockedFindUnique.mockResolvedValueOnce(userWithPassword as never);
      mockedCompare.mockResolvedValueOnce(true);

      const result = await login("ana@example.com", "secret");

      expect(result).toEqual(userPublic);
      expect(result).not.toHaveProperty("password");
    });

    it("lanza un error de credenciales inválidas si recibe un error no estándar", async () => {
      mockedFindUnique.mockRejectedValueOnce("error desconocido");

      await expect(login("ana@example.com", "secret")).rejects.toThrow(
        "Email o contraseña incorrectos."
      );
    });
  });

  describe("signup", () => {
    it("falla cuando el correo ya está registrado", async () => {
      mockedFindUnique.mockResolvedValueOnce({ id: 999 } as never);

      await expect(signup("ana@example.com", "secret")).rejects.toThrow(
        "El correo electrónico ya está registrado."
      );
      expect(mockedHash).not.toHaveBeenCalled();
      expect(mockedCreate).not.toHaveBeenCalled();
    });

    it("crea un usuario nuevo con contraseña hasheada y retorna datos públicos", async () => {
      mockedFindUnique.mockResolvedValueOnce(null);
      mockedHash.mockResolvedValueOnce("super-hash");
      mockedCreate.mockResolvedValueOnce(userPublic as never);

      const result = await signup("ana@example.com", "secret");

      expect(mockedHash).toHaveBeenCalledWith("secret", 10);
      expect(mockedCreate).toHaveBeenCalledWith({
        data: {
          email: "ana@example.com",
          password: "super-hash",
        },
        select: {
          id: true,
          email: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      expect(result).toEqual(userPublic);
    });

    it("lanza un error genérico si ocurre un fallo no estándar durante el registro", async () => {
      mockedFindUnique.mockResolvedValueOnce(null);
      mockedHash.mockRejectedValueOnce("fallo inesperado");

      await expect(signup("ana@example.com", "secret")).rejects.toThrow(
        "Error al registrar el usuario"
      );
    });
  });
});
