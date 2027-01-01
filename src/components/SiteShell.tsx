"use client";

/*
 * Site chrome, rendered ONCE from the root layout (Shlomi,
 * 2026-12-29: "אל תרנדר את הheader בכל דף" + uniform header/footer,
 * colors, fonts and look across every page). Pages render only
 * their content; header, footer, search and bag live here and are
 * identical on home, product, contact and legal pages.
 */

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import DialogClose from "./DialogClose";
import Footer from "./Footer";
import Header from "./Header";
import { products } from "@/data/products";

export type CartItem = {
  key: string;
  productName: string;
  price: number;
  colorHe: string;
  size: string;
  qty: number;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
};

type SiteContextValue = {
  query: string;
  setQuery: (query: string) => void;
  cart: CartItem[];
  cartQty: number;
  addToCart: (item: Omit<CartItem, "qty">) => void;
  openCart: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteShell");
  return ctx;
}

const productHref = (id: string) =>
  id === "raglan-white-red"
    ? "/products/the-raglan-romper"
    : id === "raglan-blue-navy"
      ? "/products/the-raglan-romper?color=blue"
      : id === "stripe-black-white"
        ? "/products/the-stripe-romper"
        : "/products/the-layered-romper";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutNote, setCheckoutNote] = useState(false);
  const cartRef = useRef<HTMLDialogElement>(null);

  const cartQty = cart.reduce((n, item) => n + item.qty, 0);

  const openCart = useCallback(() => {
    setCheckoutNote(false);
    if (!cartRef.current?.open) cartRef.current?.showModal();
  }, []);

  const addToCart = useCallback((item: Omit<CartItem, "qty">) => {
    setCart((items) => {
      const line = items.find((i) => i.key === item.key);
      if (line)
        return items.map((i) =>
          i === line ? { ...i, qty: i.qty + 1 } : i,
        );
      return [...items, { ...item, qty: 1 }];
    });
  }, []);

  const changeQty = (key: string, delta: number) =>
    setCart((items) =>
      items
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );

  const value = useMemo(
    () => ({ query, setQuery, cart, cartQty, addToCart, openCart }),
    [query, cart, cartQty, addToCart, openCart],
  );

  const searchHits = query.trim()
    ? products.filter((p) =>
        `${p.name} ${p.color}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
    : [];

  return (
    <SiteContext.Provider value={value}>
      <Header
        query={query}
        onQueryChange={setQuery}
        cartQty={cartQty}
        onBagClick={openCart}
        searchHits={searchHits.map((p) => ({
          id: p.id,
          label: `${p.name} — ${p.color}`,
          href: productHref(p.id),
        }))}
      />
      {children}
      <Footer />

      <dialog
        ref={cartRef}
        dir="rtl"
        lang="he"
        aria-label="סל הקניות"
        className="nouni-dialog nouni-dialog--drawer mr-0 ml-auto h-dvh w-[min(420px,100vw)] max-w-[100vw] border-0 bg-paper text-ink backdrop:bg-black/30"
      >
        <div className="nouni-dialog-head shrink-0">
          <h2 className="text-[22px] font-medium">סל הקניות</h2>
          <form method="dialog">
            <DialogClose type="submit" />
          </form>
        </div>
        {cart.length === 0 ? (
          <p className="min-h-0 flex-1">סל הקניות שלך ריק.</p>
        ) : (
          <>
            {/* RTL (inherited from the dialog) puts the scrollbar
                on the left (Shlomi, 2027-01-01). */}
            <div className="nouni-cart-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {cart.map((item) => (
              <div
                key={item.key}
                className="grid grid-cols-[85px_1fr] gap-[15px] border-b border-[#ddd] py-4"
              >
                <span className="relative block aspect-[3/4] w-full overflow-hidden bg-tile">
                  <Image
                    src={item.imageSrc}
                    alt={item.colorHe}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    sizes="85px"
                    className="pointer-events-none block h-full w-full object-cover"
                  />
                </span>
                <div>
                  <p dir="ltr" className="mb-[7px] text-right text-sm">
                    {item.productName}
                  </p>
                  <p className="mb-[7px] text-sm">
                    {item.colorHe} | {item.size} חודשים
                  </p>
                  <p className="mb-[7px] text-sm">
                    ₪{item.qty * item.price}
                  </p>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="הפחתת כמות"
                      onClick={() => changeQty(item.key, -1)}
                      className="min-h-[30px] min-w-[30px] cursor-pointer border border-[#ddd]"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      aria-label="הגדלת כמות"
                      onClick={() => changeQty(item.key, 1)}
                      className="min-h-[30px] min-w-[30px] cursor-pointer border border-[#ddd]"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCart((items) =>
                          items.filter((i) => i.key !== item.key),
                        )
                      }
                      className="cursor-pointer p-0 text-[13px] underline"
                    >
                      הסרה
                    </button>
                  </div>
                </div>
              </div>
              ))}
            </div>
            <div className="shrink-0 pt-[22px]">
              <div className="mb-[22px] flex justify-between text-[18px]">
                <span>סכום ביניים</span>
                <span>₪{cart.reduce((n, i) => n + i.qty * i.price, 0)}</span>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutNote(true)}
                className="w-full cursor-pointer bg-[#171717] px-4 py-3 whitespace-nowrap text-white hover:bg-[#333]"
              >
                מעבר לתשלום
              </button>
              {checkoutNote && (
                <p role="status" className="mt-4 leading-[1.6]">
                  זוהי הדמיה בלבד. מערכת סליקה והזמנות תחובר באתר המלא.
                </p>
              )}
            </div>
          </>
        )}
      </dialog>
    </SiteContext.Provider>
  );
}
