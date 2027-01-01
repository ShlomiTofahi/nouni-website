"use client";

import Link from "next/link";
import DialogClose from "./DialogClose";
import { useEffect, useRef, useState } from "react";

type AccessibilitySettings = {
  textScale: number;
  contrast: boolean;
  grayscale: boolean;
  underlineLinks: boolean;
  readableFont: boolean;
  stopAnimations: boolean;
  bigCursor: boolean;
};

const defaultSettings: AccessibilitySettings = {
  textScale: 0,
  contrast: false,
  grayscale: false,
  underlineLinks: false,
  readableFont: false,
  stopAnimations: false,
  bigCursor: false,
};

const storageKey = "nouni-accessibility-settings";

const toggles: Array<{
  key: Exclude<keyof AccessibilitySettings, "textScale">;
  label: string;
}> = [
  { key: "contrast", label: "ניגודיות גבוהה" },
  { key: "grayscale", label: "גווני אפור" },
  { key: "underlineLinks", label: "הדגשת קישורים" },
  { key: "readableFont", label: "גופן קריא" },
  { key: "stopAnimations", label: "עצירת תנועה" },
  { key: "bigCursor", label: "סמן גדול" },
];

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    if (typeof window === "undefined") return defaultSettings;
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {

    const root = document.documentElement;
    const content = document.getElementById("site-content");

    root.classList.toggle("a11y-contrast", settings.contrast);
    root.classList.toggle("a11y-underline-links", settings.underlineLinks);
    root.classList.toggle("a11y-readable-font", settings.readableFont);
    root.classList.toggle("a11y-stop-animations", settings.stopAnimations);
    root.classList.toggle("a11y-big-cursor", settings.bigCursor);

    if (content) {
      const filters = [
        settings.grayscale ? "grayscale(1)" : "",
        settings.contrast ? "contrast(1.18)" : "",
      ].filter(Boolean);
      content.style.filter = filters.join(" ");
      content.style.setProperty(
        "zoom",
        String(1 + settings.textScale * 0.1),
      );
    }

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(settings));
    } catch {
      // The settings still apply for the current page view.
    }
  }, [settings]);

  /* Modal dialog like every other popup on the site (Shlomi,
     2027-01-01): same padding top and bottom, × on the left on
     the title's top line, background inert and scroll-locked
     while open. Native <dialog> gives Esc, focus trap and
     focus return to the toggle button. */
  const openPanel = () => {
    if (!panelRef.current?.open) panelRef.current?.showModal();
    panelRef.current
      ?.querySelector<HTMLButtonElement>("button")
      ?.focus({ preventScroll: true });
  };

  const closePanel = () => {
    panelRef.current?.close();
  };

  const toggleSetting = (key: (typeof toggles)[number]["key"]) => {
    setSettings((current) => ({ ...current, [key]: !current[key] }));
  };

  const changeTextScale = (change: number) => {
    setSettings((current) => ({
      ...current,
      textScale: Math.min(3, Math.max(-1, current.textScale + change)),
    }));
  };

  return (
    <div dir="rtl" lang="he" className="fixed bottom-4 left-4 z-[9999] tablet:bottom-6 tablet:left-6">
      <dialog
          ref={panelRef}
          aria-label="כלי נגישות"
          onClose={() => setOpen(false)}
          onToggle={(event) => setOpen(event.currentTarget.open)}
          className="nouni-dialog nouni-dialog--panel fixed bottom-20 left-4 m-0 w-[min(320px,calc(100vw-2rem))] border border-[#d9d5cf] bg-[#f8f6f3] text-[#171717] shadow-[0_18px_50px_rgba(23,23,23,0.18)] backdrop:bg-black/30 tablet:bottom-[88px] tablet:left-6"
        >
          <div className="nouni-dialog-head">
            <div>
              <p dir="ltr" className="text-left text-[11px] tracking-[0.24em] text-[#666]">
                NOUNI
              </p>
              <h2 className="mt-1 text-xl font-semibold">נגישות</h2>
            </div>
            <DialogClose
              label="סגירת כלי הנגישות"
              onClick={closePanel}
            />
          </div>

          <div className="mb-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => changeTextScale(1)}
              disabled={settings.textScale >= 3}
              className="cursor-pointer border border-[#171717] bg-transparent px-3 py-3 text-sm hover:bg-[#efedeb] disabled:cursor-not-allowed disabled:opacity-40"
            >
              הגדלת טקסט <span aria-hidden="true">A+</span>
            </button>
            <button
              type="button"
              onClick={() => changeTextScale(-1)}
              disabled={settings.textScale <= -1}
              className="cursor-pointer border border-[#171717] bg-transparent px-3 py-3 text-sm hover:bg-[#efedeb] disabled:cursor-not-allowed disabled:opacity-40"
            >
              הקטנת טקסט <span aria-hidden="true">A−</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {toggles.map((toggle) => {
              const active = settings[toggle.key];
              return (
                <button
                  key={toggle.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleSetting(toggle.key)}
                  className={`cursor-pointer border px-3 py-3 text-sm transition-colors ${
                    active
                      ? "border-[#171717] bg-[#171717] text-[#f8f6f3]"
                      : "border-[#d9d5cf] bg-transparent hover:bg-[#efedeb]"
                  }`}
                >
                  {toggle.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSettings(defaultSettings)}
            className="mt-3 w-full cursor-pointer border border-[#171717] bg-transparent px-3 py-3 text-sm hover:bg-[#efedeb]"
          >
            איפוס הגדרות
          </button>

          <Link
            href="/accessibility"
            onClick={closePanel}
            className="mt-4 block text-center text-sm underline underline-offset-4"
          >
            הצהרת נגישות
          </Link>
      </dialog>

      <button
        ref={buttonRef}
        type="button"
        onClick={openPanel}
        aria-label={open ? "סגירת כלי הנגישות" : "פתיחת כלי הנגישות"}
        aria-expanded={open}
        className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full border border-[#171717] bg-[#171717] text-[#f8f6f3] shadow-[0_10px_30px_rgba(23,23,23,0.24)] transition-transform hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-7 w-7 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]"
        >
          <circle cx="12" cy="4.5" r="1.7" fill="currentColor" stroke="none" />
          <path d="M4.5 9.5c2.5.7 5 1 7.5 1s5-.3 7.5-1" />
          <path d="M12 10.5v4" />
          <path d="m12 14.5-3 6" />
          <path d="m12 14.5 3 6" />
        </svg>
      </button>
    </div>
  );
}
