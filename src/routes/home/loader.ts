import { getAllCategories } from "@/services/category.service";

export async function loader() {
  const categories = await getAllCategories();

  return { categories };
}
