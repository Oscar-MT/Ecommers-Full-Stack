import { API_URL } from "@/constants";
import {
  Product,
  ProductResponse,
  ProductsByCategoryResponse,
} from "@/models/product.model";

export async function getProductsByCategoryId(
  categoryId: number
): Promise<Product[]> {
  const response = await fetch(
    `${API_URL}/api/categories/${categoryId}/products`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Error al obtener los productos por categoría");
  }

  const { data: products }: ProductsByCategoryResponse = await response.json();

  return products;
}

export async function getProductById(id: number): Promise<Product | null> {
  const response = await fetch(`${API_URL}/api/products/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Error al obtener las categorías");
  }

  const { data: product }: ProductResponse = await response.json();

  return product || null;
}
