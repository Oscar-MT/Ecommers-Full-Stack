import { Minus, Plus, Trash2 } from "lucide-react";
import { Link, useFetcher, useRouteLoaderData } from "react-router";

import { Button, Container, Section } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

import { clientLoader as rootLoader } from "../root/loader";

export default function Cart() {
  const { cart } = useRouteLoaderData<typeof rootLoader>("root-node")!;

  const fetcher = useFetcher();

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
                  <fetcher.Form method="post" action="/cart/remove-item">
                    <input
                      type="hidden"
                      name="productId"
                      value={item.productId}
                    />
                    <Button type="submit" size="sm-icon" variant="outline">
                      <Trash2 />
                    </Button>
                  </fetcher.Form>
                </div>
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <p className="text-3.5 leading-5 font-medium">
                    {formatPrice(item.price)}
                  </p>
                  <div className="flex gap-4 items-center">
                    <fetcher.Form method="post" action="/cart/update-item">
                      <input
                        type="hidden"
                        name="productId"
                        value={item.productId}
                      />
                      <input
                        type="hidden"
                        name="quantity"
                        value={item.quantity - 1}
                      />
                      <Button
                        type="submit"
                        variant="outline"
                        size="sm-icon"
                        disabled={item.quantity === 1}
                      >
                        <Minus />
                      </Button>
                    </fetcher.Form>
                    <span className="h-8 w-8 flex justify-center items-center border border-border rounded-md p-2">
                      {item.quantity}
                    </span>
                    <fetcher.Form method="post" action="/cart/update-item">
                      <input
                        type="hidden"
                        name="productId"
                        value={item.productId}
                      />
                      <input
                        type="hidden"
                        name="quantity"
                        value={item.quantity + 1}
                      />
                      <Button type="submit" variant="outline" size="sm-icon">
                        <Plus />
                      </Button>
                    </fetcher.Form>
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
