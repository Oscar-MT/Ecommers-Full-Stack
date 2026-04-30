import { Category } from "@/models/category.model";
import { getCategoryBySlug } from "@/services/category.service";
import { getProductsByCategoryId } from "@/services/product.service";

import { Route } from "./+types";

function isValidCategorySlug(slug: string | undefined): boolean {
  const validSlugs = ["polos", "tazas", "stickers"];
  return slug !== undefined && validSlugs.includes(slug);
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const { category: slug } = params;

  if (!isValidCategorySlug(slug)) {
    throw new Response("Categoría no válida", { status: 400 });
  }

  const category = (await getCategoryBySlug(slug!)) as Category;

  if (!category) {
    throw new Response("Categoría no encontrada", { status: 404 });
  }

  const products = await getProductsByCategoryId(category.id);

  return { category, products };
}
