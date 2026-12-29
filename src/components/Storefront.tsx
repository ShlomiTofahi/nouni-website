"use client";

import { useMemo } from "react";
import { products } from "@/data/products";
import Collection from "./Collection";
import Hero from "./Hero";
import { useSite } from "./SiteShell";
import Story from "./Story";

/* Home content only — header/footer come from SiteShell in the
   root layout. Search query is shared from the header. */
export default function Storefront() {
  const { query } = useSite();

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter((product) =>
      `${product.name} ${product.color}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  return (
    <main>
      <Hero />
      <Collection products={visibleProducts} query={query} />
      <Story />
    </main>
  );
}
