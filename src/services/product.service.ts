import { prisma } from "@/db/prisma.server";
import { Product } from "@/models/product.model";

export interface ChatProductMatch {
  id: number;
  title: string;
  description: string;
  price: number;
  category: {
    title: string;
  };
}

export async function getProductsByCategoryId(
  categoryId: number
): Promise<Product[]> {
  try {
    const products = await prisma.product.findMany({
      where: { categoryId },
      orderBy: { id: "asc" },
    });

    return products as Product[];
  } catch (error) {
    console.log("Error al obtener los productos por categoría", error);
    throw new Error("Error al obtener los productos por categoría");
  }
}

export async function getProductById(id: number): Promise<Product | null> {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return null;
    }

    return product as Product;
  } catch (error) {
    console.log("Error al obtener el producto por ID", error);
    throw new Error("Error al obtener el producto");
  }
}

export async function searchProductsByText(
  query: string,
  limit = 5
): Promise<ChatProductMatch[]> {
  try {
    const sanitizedQuery = query.trim();

    if (!sanitizedQuery) {
      return [];
    }

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { title: { contains: sanitizedQuery, mode: "insensitive" } },
          { description: { contains: sanitizedQuery, mode: "insensitive" } },
          {
            category: {
              title: { contains: sanitizedQuery, mode: "insensitive" },
            },
          },
        ],
      },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        category: {
          select: {
            title: true,
          },
        },
      },
      take: limit,
      orderBy: { id: "asc" },
    });

    return products as ChatProductMatch[];
  } catch (error) {
    console.log("Error al buscar productos por texto", error);
    throw new Error("Error al buscar productos");
  }
}

export interface ChatProductContext {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
}

export async function getAllProductsForChat(): Promise<ChatProductContext[]> {
  try {
    const products = await prisma.product.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        category: {
          select: {
            title: true,
          },
        },
      },
      orderBy: { id: "asc" },
    });

    return products.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      category: p.category.title,
    }));
  } catch (error) {
    console.log("Error al obtener todos los productos para el chat", error);
    return [];
  }
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  try {
    if (ids.length === 0) return [];
    const products = await prisma.product.findMany({
      where: {
        id: { in: ids },
      },
      select: {
        id: true,
        title: true,
        price: true,
        imgSrc: true,
      },
    });
    return products as Product[];
  } catch (error) {
    console.log("Error al obtener productos por IDs", error);
    return [];
  }
}
