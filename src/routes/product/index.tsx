import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { Button, Container, ContainerLoader, Separator } from "@/components/ui";
import { useCart } from "@/contexts/cart.context";
import { formatPrice } from "@/lib/utils";
import { type Product } from "@/models/product.model";
import { getProductById } from "@/services/product.service";

import NotFound from "../not-found";

export default function Product() {
  const { loading: cartLoading, updateCartItem, cart } = useCart();

  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      try {
        const data = await getProductById(Number(id));
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  function handleAddToCart() {
    if (!product || !cart) return;

    const cartItem = cart.items.find((item) => item.productId === product.id);
    const newQuantity = cartItem ? cartItem.quantity + 1 : 1;

    updateCartItem(product.id, newQuantity);
  }

  if (loading) return <ContainerLoader />;

  if (!product) {
    return <NotFound />;
  }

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
            <Button
              size="xl"
              className="w-full md:w-80"
              onClick={handleAddToCart}
              disabled={cartLoading}
            >
              {cartLoading ? "Agregando..." : "Agregar al Carrito"}
            </Button>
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
