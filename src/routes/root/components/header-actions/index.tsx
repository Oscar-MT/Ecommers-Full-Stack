import { ShoppingCart } from "lucide-react";
import { Link, useRouteLoaderData } from "react-router";

import { Button } from "@/components/ui";

import { clientLoader as rootLoader } from "../../loader";

export default function HeaderActions() {
  const { cart } = useRouteLoaderData<typeof rootLoader>("root-node")!;

  const totalItems = cart ? cart.totals.itemCount : 0;

  return (
    <div className="flex items-center gap-2">
      <Button
        size="xl-icon"
        variant="ghost"
        aria-label="Carrito de compras"
        asChild
        className="relative"
      >
        <Link to="/cart">
          <ShoppingCart />
          {totalItems > 0 && (
            <span className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-background text-xs text-primary-foreground">
              {totalItems}
            </span>
          )}
        </Link>
      </Button>
    </div>
  );
}
