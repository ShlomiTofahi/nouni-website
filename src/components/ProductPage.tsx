"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Footer from "./Footer";
import {
  raglanDustyBlueNavy,
  raglanOffWhiteCherryRed,
} from "@/data/raglanImages";

/*
 * Ported faithfully from Shlomi's design file
 * (NOUNI-product-page.html, 2026-12-29): Hebrew RTL product page for
 * THE RAGLAN ROMPER. Price, stock and product details are a design
 * preview, exactly as the design's own preview note says; checkout,
 * size-guide table and policies remain placeholders.
 */

const PRICE = 129;

const colors = [
  {
    name: "Off White / Cherry Red",
    he: "לבן / אדום",
    src: raglanOffWhiteCherryRed,
  },
  {
    name: "Dusty Blue / Navy",
    he: "תכלת / נייבי",
    src: raglanDustyBlueNavy,
  },
];

const sizes = ["0–3", "3–6", "6–12", "12–18", "18–24"];

const shotLabels = [
  "אוברול לבן ואדום",
  "אוברול תכלת ונייבי",
  "תקריב הצווארון",
  "תקריב התיקתקים",
];

type CartItem = { color: number; size: string; qty: number };

function shotClass(shot: number) {
  if (shot === 2) return "neck";
  if (shot === 3) return "snaps";
  return "";
}

function Photo({
  color,
  shot,
  className = "",
}: {
  color: number;
  shot?: number;
  className?: string;
}) {
  const kind = shot === undefined ? "" : shotClass(shot);
  const imgClass =
    kind === "neck"
      ? "w-[245%] max-w-none -translate-x-1/2 -translate-y-[27%] left-1/2 top-0"
      : kind === "snaps"
        ? "w-[240%] max-w-none -translate-x-1/2 -translate-y-[54%] left-1/2 top-0"
        : "w-full -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2";
  return (
    <span
      className={`relative isolate block aspect-[3/4] w-full overflow-hidden bg-[#f2efed] ${className}`}
    >
      <Image
        src={colors[color].src}
        alt={colors[color].he}
        width={707}
        height={1536}
        sizes="(max-width: 760px) 100vw, 50vw"
        className={`pointer-events-none absolute block h-auto ${imgClass}`}
      />
    </span>
  );
}

const iconClass =
  "h-[23px] w-[23px] fill-none stroke-current [stroke-width:1.5] tablet:h-[27px] tablet:w-[27px]";
const iconButtonClass =
  "inline-flex min-h-11 min-w-[38px] cursor-pointer items-center justify-center p-1 tablet:min-w-11 tablet:p-1.5";
const dialogClass =
  "w-[min(90vw,460px)] border border-[#ddd] bg-white p-[25px] text-[#171717] backdrop:bg-black/30";
const drawerClass =
  "h-dvh max-h-dvh w-[min(420px,100vw)] max-w-[100vw] border-0 p-5 backdrop:bg-black/30 tablet:p-[26px]";
const solidClass =
  "w-full cursor-pointer bg-[#171717] px-4 py-3 whitespace-nowrap text-white hover:bg-[#333]";

export default function ProductPage({
  initialColor = 0,
}: {
  initialColor?: number;
}) {
  const [color, setColor] = useState(initialColor === 1 ? 1 : 0);
  const [shot, setShot] = useState(initialColor === 1 ? 1 : 0);
  const [chosenSize, setChosenSize] = useState("");
  const [sizeError, setSizeError] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [query, setQuery] = useState("");
  const [infoTitle, setInfoTitle] = useState("");
  const [infoText, setInfoText] = useState("");

  const infoRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);
  const cartRef = useRef<HTMLDialogElement>(null);
  const zoomRef = useRef<HTMLDialogElement>(null);
  const sizesRef = useRef<HTMLDivElement>(null);

  const cartQty = cart.reduce((n, item) => n + item.qty, 0);
  const searchHit = "the raglan romper אוברול רגלן אדום תכלת".includes(
    query.trim().toLowerCase(),
  );

  const selectPhoto = (nextShot: number) => {
    setShot(nextShot);
    if (nextShot < 2) setColor(nextShot);
  };

  const showInfo = (title: string, text: string) => {
    [menuRef, searchRef, cartRef, zoomRef].forEach((ref) =>
      ref.current?.close(),
    );
    setInfoTitle(title);
    setInfoText(text);
    infoRef.current?.showModal();
  };

  const addToCart = () => {
    if (!chosenSize) {
      setSizeError("יש לבחור מידה לפני הוספה לסל.");
      sizesRef.current?.querySelector("button")?.focus();
      return;
    }
    setCart((items) => {
      const line = items.find(
        (item) => item.color === color && item.size === chosenSize,
      );
      if (line) {
        return items.map((item) =>
          item === line ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...items, { color, size: chosenSize, qty: 1 }];
    });
    cartRef.current?.showModal();
  };

  const changeQty = (index: number, delta: number) =>
    setCart((items) =>
      items
        .map((item, i) =>
          i === index ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );

  const dialogHead = (title: React.ReactNode) => (
    <div className="mb-[22px] flex items-center justify-between gap-4">
      {title}
      <form method="dialog">
        <button
          type="submit"
          aria-label="סגירה"
          className={`${iconButtonClass} text-xl`}
        >
          ×
        </button>
      </form>
    </div>
  );

  return (
    <div className="bg-white text-[#171717]">
      <header className="grid h-[65px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#ddd] bg-white px-[10px] tablet:h-[72px] tablet:px-[3.5%] wide:h-[88px]">
        <button
          type="button"
          aria-label="פתיחת תפריט"
          onClick={() => menuRef.current?.showModal()}
          className={`${iconButtonClass} justify-self-start`}
        >
          <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
            <path d="M3 5h18M3 12h18M3 19h18" />
          </svg>
        </button>
        <Link
          href="/"
          lang="en"
          aria-label="NOUNI"
          className="text-[25px] leading-none font-medium tracking-[0.2em] tablet:text-[clamp(26px,3.3vw,48px)] tablet:tracking-[0.24em]"
        >
          NOUNI
        </Link>
        <div className="flex justify-end gap-0 tablet:gap-5">
          <button
            type="button"
            aria-label="חיפוש"
            onClick={() => searchRef.current?.showModal()}
            className={iconButtonClass}
          >
            <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="m15.2 15.2 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="סל קניות"
            onClick={() => cartRef.current?.showModal()}
            className={iconButtonClass}
          >
            <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
              <path d="M4 7h16l1 15H3zM8 8V5a4 4 0 0 1 8 0v3" />
            </svg>
            {cartQty > 0 && (
              <span className="min-w-3 text-[11px]">{cartQty}</span>
            )}
          </button>
        </div>
      </header>

      <main
        id="product"
        className="mx-auto max-w-[1700px] pb-8 tablet:grid tablet:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] tablet:items-start tablet:gap-[26px] tablet:px-[3%] tablet:pt-7 tablet:pb-10 wide:grid-cols-[minmax(0,1.15fr)_minmax(0,0.87fr)] wide:gap-[clamp(28px,3.7vw,56px)] wide:px-[3.5%] wide:pt-10 wide:pb-[52px]"
      >
        <section aria-label="תמונות המוצר" className="grid min-w-0 gap-2.5 tablet:gap-2 wide:grid-cols-[minmax(62px,17%)_minmax(0,1fr)] wide:gap-[14px]">
          <button
            type="button"
            aria-label="הגדלת תמונת המוצר"
            onClick={() => zoomRef.current?.showModal()}
            className="block w-full cursor-zoom-in p-0 wide:order-2"
          >
            <Photo
              color={color}
              shot={shot}
              className="aspect-[4/5] tablet:aspect-[3/4]"
            />
          </button>
          <div className="flex justify-center gap-2 px-4 tablet:justify-start tablet:px-0 wide:order-1 wide:flex-col wide:gap-3 wide:pt-3">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                aria-label={shotLabels[i]}
                aria-pressed={shot === i}
                onClick={() => selectPhoto(i)}
                className={`block w-[19%] max-w-[72px] min-w-0 p-0 tablet:max-w-[90px] wide:w-full wide:max-w-none ${
                  shot === i
                    ? "border-2 border-[#171717]"
                    : "border border-transparent"
                }`}
              >
                <Photo color={i < 2 ? i : color} shot={i} />
              </button>
            ))}
          </div>
        </section>

        <section className="min-w-0 px-[18px] pt-[25px] tablet:px-0 tablet:pt-3">
          <h1
            lang="en"
            className="mb-2.5 text-[27px] leading-[1.15] font-semibold tracking-[-0.025em] tablet:mb-[14px] tablet:text-[clamp(25px,3vw,45px)]"
          >
            THE RAGLAN ROMPER
          </h1>
          <p dir="ltr" className="mb-5 text-left text-[25px] tablet:mb-[25px] tablet:text-[clamp(24px,2.4vw,34px)]">
            ₪{PRICE}
          </p>

          <div className="border-t border-[#d6d6d6] py-[18px] tablet:py-[21px] tablet:pb-[23px]">
            <p dir="rtl" className="mb-2.5 text-right text-[17px] font-medium tablet:text-[clamp(16px,1.6vw,23px)]">
              צבע
            </p>
            <div className="flex items-center gap-[15px]">
              {colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.he}
                  aria-pressed={color === i}
                  onClick={() => selectPhoto(i)}
                  className={`block w-[60px] p-0 tablet:w-[68px] wide:w-[88px] ${
                    color === i
                      ? "border-2 border-[#171717]"
                      : "border border-transparent"
                  }`}
                >
                  <Photo color={i} className="aspect-[4/5]" />
                </button>
              ))}
            </div>
            <p lang="en" className="mt-2 text-[13px] text-[#666]">
              {colors[color].name}
            </p>
          </div>

          <div className="border-t border-[#d6d6d6] py-[18px] tablet:py-[21px] tablet:pb-[23px]">
            <div className="mb-[14px] flex items-baseline justify-between gap-2.5 tablet:mb-[22px]">
              <button
                type="button"
                onClick={() =>
                  showInfo(
                    "מדריך מידות",
                    "המידות מסומנות בחודשים: 0–3, 3–6, 6–12, 12–18, 18–24. טבלת מידות בסנטימטרים תתווסף לאחר אישור הדגמים.",
                  )
                }
                className="cursor-pointer p-0 text-[14px] underline tablet:text-[clamp(14px,1.3vw,20px)]"
              >
                מדריך מידות
              </button>
              <p dir="rtl" className="text-right text-[17px] font-medium tablet:text-[clamp(16px,1.6vw,23px)]">
                בחירת מידה (חודשים)
              </p>
            </div>
            <div ref={sizesRef} className="grid grid-cols-5 gap-2.5 max-[1100px]:gap-[5px]">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={chosenSize === size}
                  onClick={() => {
                    setChosenSize(size);
                    setSizeError("");
                  }}
                  className={`min-h-[43px] cursor-pointer border px-[3px] py-1.5 text-[14px] whitespace-nowrap tablet:min-h-12 tablet:text-[clamp(13px,1.5vw,21px)] ${
                    chosenSize === size
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#8e8e8e] bg-transparent"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            dir="rtl"
            onClick={addToCart}
            className="mt-[14px] mb-[25px] min-h-[53px] w-full cursor-pointer bg-[#171717] text-[18px] font-medium text-white hover:bg-[#333] tablet:mt-[18px] tablet:mb-8 tablet:min-h-[60px] tablet:text-[clamp(18px,1.8vw,26px)]"
          >
            הוספה לסל
          </button>
          {sizeError && (
            <p role="alert" dir="rtl" className="-mt-5 mb-[17px] text-right text-sm text-[#ad2020]">
              {sizeError}
            </p>
          )}

          <div dir="rtl" className="border-t border-[#bbb] text-right">
            {[
              [
                "פרטי המוצר והרכב הבד",
                "אוברול ריב ללא רגליות, בגזרה מעט משוחררת עם שרוולי רגלן בגוון מנוגד, צווארון עגול וסגירת תיקתקים בין הרגליים. הרכב מתוכנן: 93% כותנה, 7% לייקרה.",
              ],
              [
                "הוראות כביסה",
                "הוראות הכביסה הסופיות יופיעו בהתאם לתווית המוצר.",
              ],
              [
                "משלוחים ואספקה",
                "פרטי המשלוח, העלויות וזמני האספקה יעודכנו עם השקת האתר.",
              ],
              [
                "החלפות והחזרות",
                "מדיניות ההחלפות וההחזרות המלאה תתווסף לפני השקת האתר.",
              ],
            ].map(([title, body]) => (
              <details key={title} className="group border-b border-[#bbb]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2.5 py-[15px] text-[17px] tablet:text-[clamp(16px,1.75vw,24px)] [&::-webkit-details-marker]:hidden">
                  {title}
                  <span aria-hidden="true" className="text-[29px] leading-none font-light">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="mb-4 text-[15px] leading-[1.65] text-[#555]">
                  {body}
                </p>
              </details>
            ))}
          </div>
          <p dir="rtl" className="mt-4 text-right text-xs leading-normal text-[#777]">
            הדמיה עיצובית — מחיר, מלאי ופרטי המוצר להמחשה בלבד.
          </p>
        </section>
      </main>

      <Footer />

      <dialog ref={infoRef} dir="rtl" className={`${dialogClass} m-auto`}>
        {dialogHead(
          <h2 className="text-[22px] font-medium">{infoTitle}</h2>,
        )}
        <p className="mb-[22px] leading-[1.6]">{infoText}</p>
        <form method="dialog">
          <button type="submit" className={solidClass}>
            סגירה
          </button>
        </form>
      </dialog>

      <dialog ref={menuRef} className={`${drawerClass} mr-auto ml-0`}>
        {dialogHead(
          <span className="text-[27px] font-medium tracking-[0.24em]">
            NOUNI
          </span>,
        )}
        <div className="mt-10 grid gap-6 text-[22px]">
          {["NEW IN", "SHOP ALL", "OUR STORY", "CONTACT US"].map(
            (section) => (
              <button
                key={section}
                type="button"
                onClick={() =>
                  showInfo(section, "עמוד זה יחובר לאתר המלא.")
                }
                className="cursor-pointer p-0 text-left"
              >
                {section}
              </button>
            ),
          )}
          <button
            type="button"
            aria-label="Instagram"
            onClick={() =>
              showInfo(
                "Instagram",
                "הקישור ותוכן העמוד יתווספו לפני עליית החנות לאוויר.",
              )
            }
            className="cursor-pointer justify-self-start p-0"
          >
            <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".7" />
            </svg>
          </button>
          <small className="text-sm text-[#777]">
            A little more than basic.
          </small>
        </div>
      </dialog>

      <dialog ref={searchRef} dir="rtl" className={`${dialogClass} m-auto`}>
        {dialogHead(<h2 className="text-[22px] font-medium">חיפוש</h2>)}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="חפשו פריט"
          aria-label="חיפוש פריט"
          className="w-full border border-[#aaa] p-3"
        />
        {searchHit ? (
          <button
            type="button"
            dir="ltr"
            onClick={() => {
              searchRef.current?.close();
              document
                .getElementById("product")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-[15px] w-full cursor-pointer border-b border-[#ddd] py-[15px] text-left"
          >
            THE RAGLAN ROMPER — ₪{PRICE}
          </button>
        ) : (
          <p>לא נמצאו פריטים.</p>
        )}
      </dialog>

      <dialog ref={cartRef} dir="rtl" className={`${drawerClass} mr-0 ml-auto`}>
        {dialogHead(
          <h2 className="text-[22px] font-medium">סל הקניות</h2>,
        )}
        {cart.length === 0 ? (
          <p>סל הקניות שלך ריק.</p>
        ) : (
          <>
            {cart.map((item, i) => (
              <div
                key={`${item.color}-${item.size}`}
                className="grid grid-cols-[85px_1fr] gap-[15px] border-b border-[#ddd] py-4"
              >
                <Photo color={item.color} />
                <div>
                  <p dir="ltr" className="mb-[7px] text-right text-sm">
                    THE RAGLAN ROMPER
                  </p>
                  <p className="mb-[7px] text-sm">
                    {colors[item.color].he} | {item.size} חודשים
                  </p>
                  <p className="mb-[7px] text-sm">₪{item.qty * PRICE}</p>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="הפחתת כמות"
                      onClick={() => changeQty(i, -1)}
                      className="min-h-[30px] min-w-[30px] cursor-pointer border border-[#ddd]"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      aria-label="הגדלת כמות"
                      onClick={() => changeQty(i, 1)}
                      className="min-h-[30px] min-w-[30px] cursor-pointer border border-[#ddd]"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCart((items) =>
                          items.filter((_, index) => index !== i),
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
            <div className="my-[22px] flex justify-between text-[18px]">
              <span>סכום ביניים</span>
              <span>₪{cartQty * PRICE}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                showInfo(
                  "מעבר לתשלום",
                  "זוהי הדמיה בלבד. מערכת סליקה והזמנות תחובר באתר המלא.",
                )
              }
              className={solidClass}
            >
              מעבר לתשלום
            </button>
          </>
        )}
      </dialog>

      <dialog
        ref={zoomRef}
        className="m-auto w-[min(90vw,650px)] border border-[#ddd] bg-white p-3 backdrop:bg-black/30"
      >
        {dialogHead(<span />)}
        <Photo
          color={color}
          shot={shot}
          className="mx-auto max-h-[78dvh] max-w-full"
        />
      </dialog>
    </div>
  );
}
