import { API_URL } from "@/constants";
import { Category } from "@/models/category.model";

/**
 * Fetches all categories from the backend API.
 * @returns A promise that resolves to an array of categories.
 */
export async function getAllCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/api/categories`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Error al obtener las categorías");
  }

  const { data: categories }: { data: Category[] } = await response.json();

  return categories || [];
}

/**
 * Fetches a category by its slug from the backend API.
 * @param slug The slug of the category to fetch.
 * @returns A promise that resolves to the category or null if not found.
 */
export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  const categories = await getAllCategories();

  const category = categories.find((cat) => cat.slug === slug);

  return category || null;
}
