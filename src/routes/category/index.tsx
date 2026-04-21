import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";

import { Container, ContainerLoader } from "@/components/ui";
import { type Category } from "@/models/category.model";
import { Product } from "@/models/product.model";
import { getCategoryBySlug } from "@/services/category.service";
import { getProductsByCategoryId } from "@/services/product.service";

import NotFound from "../not-found";
import { PriceFilter } from "./components/price-filter";
import { ProductCard } from "./components/product-card";

function isValidCategorySlug(slug: string | undefined): boolean {
  const validSlugs = ["polos", "tazas", "stickers"];
  return slug !== undefined && validSlugs.includes(slug);
}

export default function Category() {
  const { category: categorySlug } = useParams<{
    category: Category["slug"];
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  useEffect(() => {
    if (!isValidCategorySlug(categorySlug)) return;

    async function fetchCategory() {
      const category = await getCategoryBySlug(categorySlug!);
      setCategory(category);
    }

    fetchCategory();
  }, [categorySlug]);

  useEffect(() => {
    if (!category) return;

    async function fetchProducts() {
      const products = await getProductsByCategoryId(category!.id);
      setProducts(products);
      setLoading(false);
    }

    setLoading(true);
    fetchProducts();
  }, [category]);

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

  if (!isValidCategorySlug(categorySlug)) {
    return <NotFound />;
  }

  if (!category || loading) return <ContainerLoader />;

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
