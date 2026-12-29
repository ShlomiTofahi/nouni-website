import type { Metadata } from "next";
import { Suspense } from "react";
import ProductPage from "@/components/ProductPage";

export const metadata: Metadata = {
  title: "THE RAGLAN ROMPER",
  description:
    "NOUNI Raglan Romper — ribbed footless romper with contrast raglan sleeves, in Off White / Cherry Red and Dusty Blue / Navy.",
  alternates: {
    canonical: "/products/the-raglan-romper",
  },
  openGraph: {
    title: "THE RAGLAN ROMPER | NOUNI",
    description:
      "NOUNI Raglan Romper — ribbed footless romper with contrast raglan sleeves.",
    url: "/products/the-raglan-romper",
    images: [
      {
        url: "/images/raglan-romper-off-white-cherry-red.webp",
        width: 707,
        height: 1536,
        alt: "NOUNI Raglan Romper in off white and cherry red",
      },
    ],
  },
};

async function ProductWithColor({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const color = (await searchParams).color;
  return <ProductPage initialColor={color === "blue" ? 1 : 0} />;
}

export default function RaglanRomperPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense fallback={<ProductPage />}>
      <ProductWithColor searchParams={searchParams} />
    </Suspense>
  );
}
