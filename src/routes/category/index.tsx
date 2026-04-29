import { useLoaderData, useSearchParams } from "react-router";

import { Container } from "@/components/ui";
import { type Category } from "@/models/category.model";

import { PriceFilter } from "./components/price-filter";
import { ProductCard } from "./components/product-card";
import { clientLoader as categoryLoader } from "./loader";

export { clientLoader } from "./loader";

export default function Category() {
  const [searchParams, setSearchParams] = useSearchParams();

  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const { category, products } = useLoaderData<typeof categoryLoader>();

  const handlePriceChange = (min: string, max: string) => {
    const params = new URLSearchParams(searchParams);
    if (min) params.set("minPrice", min);
    else params.delete("minPrice");
    if (max) params.set("maxPrice", max);
    else params.delete("maxPrice");
    setSearchParams(params);
  };

  const filteredProducts = products.filter((product) => {
    const min = minPrice ? parseFloat(minPrice) * 100 : 0;
    const max = maxPrice ? parseFloat(maxPrice) * 100 : Infinity;
    return product.price >= min && product.price <= max;
  });

  return (
    <>
      <section className="border-b border-border py-10">
        <Container>
          <div className="max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold">{category.title}</h1>
            <p className="text-sm text-muted-foreground">
              {category.description}
            </p>
          </div>
        </Container>
      </section>
      <section className="py-10">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row">
            <PriceFilter
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              className="w-full max-w-sm lg:max-w-xs"
            />
            <div className="grid grow gap-8 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
