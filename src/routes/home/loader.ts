import { getAllCategories } from "@/services/category.service";

export async function clientLoader() {
  const categories = await getAllCategories();

  return { categories };
}
