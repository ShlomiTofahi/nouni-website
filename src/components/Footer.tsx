"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import DialogClose from "./DialogClose";

const customerServiceLinks = ["משלוחים ואספקה", "החלפות והחזרות"];
const infoLinks = [
  { href: "/terms", label: "תקנון האתר" },
  { href: "/privacy", label: "מדיניות פרטיות" },
  { href: "/accessibility", label: "הצהרת נגישות" },
];

export default function Footer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dialogTitle, setDialogTitle] = useState("");
  const [newsletterNote, setNewsletterNote] = useState("");

  const openInfo = (title: string) => {
    setDialogTitle(title);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <footer
        dir="rtl"
        lang="he"
        className="border-t border-[#d9d5cf] bg-[#f4f2ed] px-5 pt-8 pb-5 text-right text-sm max-[700px]:px-5 tablet:px-[4%] tablet:pt-[55px] tablet:pb-[22px]"
      >
        <div className="grid grid-cols-2 gap-x-[18px] gap-y-[30px] tablet:gap-8 wide:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 tablet:col-auto">
            <div className="text-center">
              <Link
                href="/" aria-label="NOUNI — home"
                className="mb-3 inline-block indent-[0.24em] text-[28px] font-medium tracking-[0.24em] wide:text-[34px]"
              >
                NOUNI
              </Link>
              <p dir="ltr" className="mb-[14px] text-center leading-[1.6] text-[#555]">
                A little more than basic.
              </p>
            </div>
            <h3 className="mb-[18px] text-sm font-semibold">עקבו אחרינו</h3>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openInfo("אינסטגרם")}
                aria-label="אינסטגרם"
                className="inline-flex cursor-pointer items-center gap-[5px] p-0 font-[inherit] hover:underline"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current [stroke-width:1.5]"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".7" />
                </svg>
                <span>אינסטגרם</span>
              </button>
              <button
                type="button"
                onClick={() => openInfo("פייסבוק")}
                aria-label="פייסבוק"
                className="inline-flex cursor-pointer items-center gap-[5px] p-0 font-[inherit] hover:underline"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current [stroke-width:1.5]"
                  aria-hidden="true"
                >
                  <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v8" />
                </svg>
                <span>פייסבוק</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="mb-[18px] text-sm font-semibold">שירות לקוחות</h3>
            <div className="flex flex-col items-start gap-3">
              {customerServiceLinks.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => openInfo(link)}
                  className="cursor-pointer p-0 text-right font-[inherit] hover:underline"
                >
                  {link}
                </button>
              ))}
              <Link href="/contact" className="text-right hover:underline">
                יצירת קשר
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-[18px] text-sm font-semibold">מידע נוסף</h3>
            <div className="flex flex-col items-start gap-3">
              {infoLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-right hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-2 tablet:col-auto">
            <h3 className="mb-[18px] text-sm font-semibold">נשארים מעודכנים</h3>
            <p className="mb-[14px] leading-[1.6] text-[#555]">
              הירשמו לקבלת עדכונים על קולקציות חדשות והטבות.
            </p>
            <form
              className="flex"
              onSubmit={(event) => {
                event.preventDefault();
                setNewsletterNote("להמחשה בלבד — מערכת הדיוור טרם חוברה.");
              }}
            >
              <input
                type="email"
                required
                placeholder="כתובת המייל שלך"
                aria-label="כתובת מייל"
                className="min-w-0 flex-1 border border-l-0 border-[#999] bg-transparent p-3 text-right"
              />
              <button
                type="submit"
                aria-label="הרשמה"
                className="cursor-pointer border border-[#171717] bg-[#171717] px-3 whitespace-nowrap text-white"
              >
                הרשמה
              </button>
            </form>
            <p aria-live="polite" className="mt-[10px] text-xs text-[#555]">
              {newsletterNote}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3 border-t border-[#d9d5cf] pt-5 text-[11px] text-[#555] tablet:mt-10">
          <span>© 2026 NOUNI. כל הזכויות שמורות.</span>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        dir="rtl"
        lang="he"
        className="m-auto max-w-[min(90vw,460px)] border border-[#aaa] bg-[#f8f6f3] p-6 text-[#171717] backdrop:bg-black/30"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="text-base font-semibold">{dialogTitle}</h3>
          <form method="dialog">
            <DialogClose type="submit" />
          </form>
        </div>
        <p className="mb-5 leading-[1.6]">
          החלק הזה מיועד להמחשה. התוכן והקישורים יתווספו לפני השקת האתר.
        </p>
        <form method="dialog">
          <button
            type="submit"
            className="cursor-pointer border border-[#171717] px-[18px] py-2"
          >
            סגירה
          </button>
        </form>
      </dialog>
    </>
  );
}
