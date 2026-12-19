"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "NEW IN", href: "#collection" },
  { label: "SHOP ALL", href: "#collection" },
  { label: "ROMPERS", href: "#collection" },
  { label: "ABOUT", href: "#story" },
];

const iconButtonClass =
  "inline-flex min-h-11 min-w-10 cursor-pointer items-center justify-center bg-transparent p-0 text-inherit tablet:min-w-11";

const iconClass =
  "h-[25px] w-[25px] fill-none stroke-current [stroke-width:1.5]";

type HeaderProps = {
  query: string;
  onQueryChange: (query: string) => void;
};

export default function Header({ query, onQueryChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagMessageOpen, setBagMessageOpen] = useState(false);

  return (
    <>
      <header className="relative grid h-[65px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 px-[10px] tablet:h-[72px] tablet:gap-3 tablet:px-6 wide:h-20 wide:gap-5 wide:px-[4%]">
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
          className={`${iconButtonClass} justify-self-start wide:hidden`}
        >
          <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <nav
          id="primary-nav"
          className={
            menuOpen
              ? "absolute top-full right-0 left-0 z-[5] flex flex-col gap-5 bg-white p-6 text-xs whitespace-nowrap wide:static wide:flex-row wide:gap-[clamp(12px,1.5vw,25px)] wide:bg-transparent wide:p-0"
              : "hidden text-xs whitespace-nowrap wide:flex wide:gap-[clamp(12px,1.5vw,25px)]"
          }
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-inherit no-underline hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          href="/" aria-label="NOUNI — home"
          className="text-[clamp(19px,5vw,25px)] font-medium tracking-[0.18em] text-inherit no-underline hover:underline tablet:text-[34px] tablet:tracking-[0.24em]"
        >
          NOUNI
        </Link>

        <div className="flex justify-end gap-0 tablet:gap-2">
          <button
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            aria-controls="search"
            onClick={() => setSearchOpen((open) => !open)}
            className={iconButtonClass}
          >
            <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
              <circle cx="10" cy="10" r="6.5" />
              <path d="m15 15 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            aria-expanded={bagMessageOpen}
            onClick={() => setBagMessageOpen((open) => !open)}
            className={iconButtonClass}
          >
            <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
              <path d="M4 7h16l1 15H3zM8 9V5a4 4 0 0 1 8 0v4" />
            </svg>
          </button>
        </div>
      </header>

      {searchOpen && (
        <div id="search" className="bg-white px-[4%] py-4">
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search the collection"
            aria-label="Search products"
            autoFocus
            className="w-full border border-[#aaaaaa] p-3"
          />
        </div>
      )}

      {bagMessageOpen && (
        <p
          role="status"
          className="m-0 bg-white px-[4%] py-4 text-center text-sm"
        >
          Shopping bag is empty. This is a design preview.
        </p>
      )}
    </>
  );
}
