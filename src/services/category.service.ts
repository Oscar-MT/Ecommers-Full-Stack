import { query } from "@/db";
import { Category } from "@/models/category.model";

/**
 * Fetches all categories from the backend API.
 * @returns A promise that resolves to an array of categories.
 */

export async function getAllCategories(): Promise<Category[]> {
  const result = await query<Category>("SELECT * FROM categories");

  return result.rows;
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
