import { query } from "@/db/index";
import { Product } from "@/models/product.model";

export async function getProductsByCategoryId(
  categoryId: number
): Promise<Product[]> {
  try {
    const { rows: products } = await query<Product>(
      `
        SELECT *
        FROM products
        WHERE category_id = $1
      `,
      [categoryId]
    );

    return products;
  } catch (error) {
    console.log("Error al obtener los productos por categoría", error);
    throw new Error("Error al obtener los productos por categoría");
  }
}

export async function getProductById(id: number): Promise<Product | null> {
  try {
    const { rows } = await query<Product>(
      `
        SELECT *
        FROM products
        WHERE id = $1
        LIMIT 1
      `,
      [id]
    );

    return rows[0] ?? null;
  } catch (error) {
    console.log("Error al obtener el producto por ID", error);
    throw new Error("Error al obtener el producto");
  }
}
