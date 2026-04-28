import { Minus, Plus, Trash2 } from "lucide-react";
import { Link, useRouteLoaderData } from "react-router";

import { Button, Container, Section } from "@/components/ui";
import { useCart } from "@/contexts/cart.context";
import { formatPrice } from "@/lib/utils";

import { loader as rootLoader } from "../root/loader";

export default function Cart() {
  const { cart } = useRouteLoaderData<typeof rootLoader>("root")!;

  const { updateCartItem, removeCartItem } = useCart();

  return (
    <Section>
      <Container className="max-w-xl mx-auto">
        <h1 className="text-3xl leading-8 font-bold text-center mb-12">
          Carrito de compras
        </h1>
        <div className="border border-border rounded-xl flex flex-col max-w-lg mx-auto">
          {cart?.items?.map((item) => (
            <div
              key={item.productId}
              className="flex gap-6 p-6 border-b border-border"
            >
              <div className="w-20 rounded-xl bg-muted-background">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  className="w-full aspect-[2/3] object-contain"
                />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex gap-4 justify-between items-center">
                  <h2 className="text-3.5 leading-5">{item.title}</h2>
                  <Button
                    size="sm-icon"
                    variant="outline"
                    onClick={() => removeCartItem(item.productId)}
                  >
                    <Trash2 />
                  </Button>
                </div>
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <p className="text-3.5 leading-5 font-medium">
                    {formatPrice(item.price)}
                  </p>
                  <div className="flex gap-4 items-center">
                    <Button
                      onClick={() =>
                        updateCartItem(item.productId, item.quantity - 1)
                      }
                      variant="outline"
                      size="sm-icon"
                      disabled={item.quantity === 1}
                    >
                      <Minus />
                    </Button>
                    <span className="h-8 w-8 flex justify-center items-center border border-border rounded-md p-2">
                      {item.quantity}
                    </span>
                    <Button
                      onClick={() =>
                        updateCartItem(item.productId, item.quantity + 1)
                      }
                      variant="outline"
                      size="sm-icon"
                    >
                      <Plus />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-between p-6 text-4 leading-6 font-medium border-b border-border">
            <p>Total</p>
            <p>{formatPrice(cart?.totals.grandTotal || 0)}</p>
          </div>
          <div className="p-6">
            <Button size="lg" className="w-full" asChild>
              {cart?.items && cart.items.length > 0 ? (
                <Link to="/checkout">Continuar Compra</Link>
              ) : (
                <Link to="/">Ir a la tienda</Link>
              )}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
