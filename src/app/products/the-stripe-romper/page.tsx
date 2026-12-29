import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { stripeProduct } from "@/data/productPages";

/* Mock product page (2026-12-29): reuses the Raglan Romper design as a
   template. Price and details are placeholders, marked as הדמיה on the
   page itself. */
export const metadata: Metadata = {
  title: "THE STRIPE ROMPER",
  description: "NOUNI Stripe Romper — black and white striped footless romper. Mock product page; details are illustrative.",
  alternates: {
    canonical: "/products/the-stripe-romper",
  },
  openGraph: {
    title: "THE STRIPE ROMPER | NOUNI",
    description: "NOUNI Stripe Romper — black and white striped footless romper. Mock product page; details are illustrative.",
    url: "/products/the-stripe-romper",
    images: [
      {
        url: "/images/stripe-black-white-grey.jpg",
        alt: "NOUNI Stripe Romper in black and white",
      },
    ],
  },
};

export default function StripeRomperPage() {
  return <ProductPage product={stripeProduct} />;
}
