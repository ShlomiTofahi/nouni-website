import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { layeredProduct } from "@/data/productPages";

/* Mock product page (2026-12-29): reuses the Raglan Romper design as a
   template. Price and details are placeholders, marked as הדמיה on the
   page itself. */
export const metadata: Metadata = {
  title: "THE LAYERED ROMPER",
  description: "NOUNI Layered Romper — grey melange layered-look footless romper. Mock product page; details are illustrative.",
  alternates: {
    canonical: "/products/the-layered-romper",
  },
  openGraph: {
    title: "THE LAYERED ROMPER | NOUNI",
    description: "NOUNI Layered Romper — grey melange layered-look footless romper. Mock product page; details are illustrative.",
    url: "/products/the-layered-romper",
    images: [
      {
        url: "/images/layered-grey-melange-grey.jpg",
        alt: "NOUNI Layered Romper in grey melange",
      },
    ],
  },
};

export default function LayeredRomperPage() {
  return <ProductPage product={layeredProduct} />;
}
