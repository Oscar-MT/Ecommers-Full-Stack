import { getProductById } from "@/services/product.service";

import { Route } from "./+types";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const { id } = params;

  const product = await getProductById(Number(id));

  if (!product) {
    throw new Response("Product not found", { status: 404 });
  }

  return { product };
}
