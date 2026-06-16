import { prisma } from "@/db/prisma.server";
import { Product } from "@/models/product.model";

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
