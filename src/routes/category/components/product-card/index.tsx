import { Link } from "react-router";

import { formatPrice } from "@/lib/utils";
import { Product } from "@/models/product.model";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-separator">
        <div className="aspect-[3/4] bg-muted-background">
          <img
            src={product.imgSrc}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h2 className="text-sm font-medium leading-5">{product.title}</h2>
          <p className="text-sm leading-5 text-muted-foreground">
            {product.description}
          </p>
          <p className="mt-auto text-base font-medium leading-6">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}
