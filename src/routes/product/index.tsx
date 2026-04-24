import { useEffect } from "react";
import { useLoaderData } from "react-router";
import { useFetcher } from "react-router";

import { Button, Container, Separator } from "@/components/ui";
import { useCart } from "@/contexts/cart.context";
import { formatPrice } from "@/lib/utils";
import { type Product } from "@/models/product.model";

import { loader as productLoader } from "./loader";

export default function Product() {
  const { cart, setCart } = useCart();
  const fetcher = useFetcher();

  const { product } = useLoaderData<typeof productLoader>();

  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.cart) {
      setCart(fetcher.data.cart);
    }
  }, [fetcher.data, setCart, fetcher.state]);

  const cartItem = cart?.items.find((item) => item.productId === product.id);
  const newQuantity = (cartItem?.quantity ?? 0) + 1;
  const isSubmitting = fetcher.state !== "idle";

  return (
    <>
      <section className="py-12">
        <Container className="flex flex-col gap-8 md:flex-row md:items-start">
          <div className="w-full max-w-md self-center rounded-xl bg-muted-background md:max-w-xl md:flex-1 md:self-start ">
            <img
              src={product.imgSrc}
              alt={product.title}
              className="aspect-square w-full object-contain"
            />
          </div>
          <div className="flex-1">
            <h1 className="mb-3 text-3xl font-bold">{product.title}</h1>
            <p className="mb-6 text-3xl">{formatPrice(product.price)}</p>
            <p className="mb-10 text-sm text-muted-foreground">
              {product.description}
            </p>
            <fetcher.Form method="post" action="/cart/update-item">
              <input type="hidden" name="productId" value={product.id} />
              <input type="hidden" name="quantity" value={newQuantity} />
              <Button
                type="submit"
                size="xl"
                className="w-full md:w-80"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Agregando..." : "Agregar al Carrito"}
              </Button>
            </fetcher.Form>
            <Separator className="my-6" />
            <div>
              <h2 className="mb-6 text-sm font-semibold text-accent-foreground">
                Características
              </h2>
              <ul className="list-disc pl-4 text-sm text-muted-foreground">
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
