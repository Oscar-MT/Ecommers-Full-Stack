import { prisma } from "@/db/prisma.server";
import { Category } from "@/models/category.model";

/**
 * Fetches all categories from the backend API.
 * @returns A promise that resolves to an array of categories.
 */

export async function getAllCategories(): Promise<Category[]> {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: "asc" },
    });

    console.log("[category.service] Categories loaded with Prisma", {
      count: categories.length,
    });

    return categories;
  } catch (error) {
    console.error("[category.service] Error loading categories", error);
    throw new Error("Error al obtener las categorías");
  }
}

/**
 * Fetches a category by its slug from the backend API.
 * @param slug The slug of the category to fetch.
 * @returns A promise that resolves to the category or null if not found.
 */
export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  try {
    const category = await prisma.category.findUnique({
      where: { slug },
    });

    console.log("[category.service] Category loaded with Prisma", {
      slug,
      found: Boolean(category),
    });

    return category;
  } catch (error) {
    console.error("[category.service] Error loading category by slug", {
      slug,
      error,
    });
    throw new Error("Error al obtener la categoría");
  }
}
