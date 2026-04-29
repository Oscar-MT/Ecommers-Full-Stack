import { LoaderFunctionArgs } from "react-router";

import { getProductById } from "@/services/product.service";

export async function clientLoader({ params }: LoaderFunctionArgs) {
  const { id } = params;

  const product = await getProductById(Number(id));

  if (!product) {
    throw new Response("Product not found", { status: 404 });
  }

  return { product };
}
