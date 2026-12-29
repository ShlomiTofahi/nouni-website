import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "יצירת קשר",
  description:
    "יצירת קשר עם NOUNI — דף הדמיה עיצובית. הטופס טרם חובר והפרטים אינם נשלחים או נשמרים.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "יצירת קשר | NOUNI",
    description: "אנחנו כאן בשבילכם. לכל שאלה, בקשה או בירור.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <main dir="rtl" lang="he" className="min-h-screen bg-[#f8f6f3] text-ink">
        <header className="border-b border-[#d9d5cf] px-5 py-5 tablet:px-[4%]">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <Link
              href="/"
              dir="ltr"
              aria-label="NOUNI — home"
              className="text-2xl font-medium tracking-[0.24em] hover:underline"
            >
              NOUNI
            </Link>
            <Link href="/" className="text-sm hover:underline">
              חזרה לאתר
            </Link>
          </div>
        </header>

        <section className="mx-auto max-w-2xl px-4 py-8 tablet:px-6 tablet:py-14">
          <div className="bg-[#f1ede6] px-5 py-10 tablet:px-12 tablet:py-14">
            <h1
              dir="ltr"
              className="mb-6 text-center text-4xl font-semibold tracking-[0.02em] tablet:text-5xl"
            >
              CONTACT US
            </h1>
            <p className="mb-3 text-center text-lg">אנחנו כאן בשבילכם.</p>
            <p className="mb-8 text-center leading-7 text-[#444]">
              לכל שאלה, בקשה או בירור, מוזמנים להשאיר לנו הודעה.
            </p>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
