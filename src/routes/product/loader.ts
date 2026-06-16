import { getProductById } from "@/services/product.service";

import { Route } from "./+types";

export async function loader({ params }: Route.LoaderArgs) {
  const { id } = params;

  const product = await getProductById(Number(id));

  if (!product) {
    throw new Response("Product not found", { status: 404 });
  }

  return { product };
}
