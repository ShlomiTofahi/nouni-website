"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import Collection from "./Collection";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import Story from "./Story";

export default function Storefront() {
  const [query, setQuery] = useState("");

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter((product) =>
      `${product.name} ${product.color}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  return (
    <>
      <Header query={query} onQueryChange={setQuery} />
      <main>
        <Hero />
        <Collection products={visibleProducts} query={query} />
        <Story />
      </main>
      <Footer />
    </>
  );
}
