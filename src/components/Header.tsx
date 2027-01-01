"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import DialogClose from "./DialogClose";

const navLinks = [
  { label: "NEW IN", href: "/#collection" },
  { label: "SHOP ALL", href: "/#collection" },
  { label: "ROMPERS", href: "/#collection" },
  { label: "ABOUT", href: "/#story" },
];

const iconButtonClass =
  "inline-flex min-h-11 min-w-10 cursor-pointer items-center justify-center bg-transparent p-0 text-inherit tablet:min-w-11";

const iconClass =
  "h-[25px] w-[25px] fill-none stroke-current [stroke-width:1.5]";

/* Menu and search are modal dialogs like every other popup on
   the site (Shlomi, 2027-01-01): same padding top and bottom,
   × on the left on the top line, and the site behind them
   cannot scroll or be touched while they are open. */
const sheetClass =
  "nouni-dialog fixed inset-x-0 top-0 m-0 w-full max-w-none border-0 border-b border-[#d9d5cf] bg-white text-ink backdrop:bg-black/30";

type HeaderProps = {
  query: string;
  onQueryChange: (query: string) => void;
  cartQty: number;
  onBagClick: () => void;
  searchHits: { id: string; label: string; href: string }[];
};

/* The one site header, rendered once by SiteShell from the root
   layout — identical on every page. */
export default function Header({
  query,
  onQueryChange,
  cartQty,
  onBagClick,
  searchHits,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const openMenu = () => {
    searchRef.current?.close();
    if (!menuRef.current?.open) menuRef.current?.showModal();
  };

  const openSearch = () => {
    menuRef.current?.close();
    if (!searchRef.current?.open) searchRef.current?.showModal();
    searchInputRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header className="relative grid h-[65px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 px-[10px] tablet:h-[72px] tablet:gap-3 tablet:px-6 wide:h-20 wide:gap-5 wide:px-[4%]">
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={openMenu}
          className={`${iconButtonClass} justify-self-start wide:hidden`}
        >
          <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <nav
          aria-label="Primary"
          className="hidden text-xs whitespace-nowrap wide:flex wide:gap-[clamp(12px,1.5vw,25px)]"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-inherit no-underline hover:underline"
            >
              {link.label}
            </Link>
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
            onClick={openSearch}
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
            onClick={onBagClick}
            className={iconButtonClass}
          >
            <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
              <path d="M4 7h16l1 15H3zM8 9V5a4 4 0 0 1 8 0v4" />
            </svg>
            {cartQty > 0 && (
              <span className="min-w-3 text-[11px]">{cartQty}</span>
            )}
          </button>
        </div>
      </header>

      <dialog
        ref={menuRef}
        id="primary-nav"
        aria-label="Menu"
        onClose={() => setMenuOpen(false)}
        onToggle={(event) => setMenuOpen(event.currentTarget.open)}
        className={sheetClass}
      >
        <div className="nouni-dialog-head">
          <form method="dialog">
            <DialogClose type="submit" label="Close menu" />
          </form>
          <span />
        </div>
        <nav aria-label="Primary" className="flex flex-col gap-5 text-xs whitespace-nowrap">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => menuRef.current?.close()}
              className="text-inherit no-underline hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </dialog>

      <dialog
        ref={searchRef}
        id="search"
        aria-label="Search"
        onClose={() => setSearchOpen(false)}
        onToggle={(event) => setSearchOpen(event.currentTarget.open)}
        className={sheetClass}
      >
        <div className="nouni-dialog-head">
          <form method="dialog">
            <DialogClose type="submit" label="Close search" />
          </form>
          <span />
        </div>
        <input
          ref={searchInputRef}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search the collection"
          aria-label="Search products"
          className="w-full border border-[#aaaaaa] p-3"
        />
        {query.trim() &&
          (searchHits.length > 0 ? (
            <ul className="m-0 list-none p-0">
              {searchHits.map((hit) => (
                <li key={hit.id}>
                  <Link
                    href={hit.href}
                    onClick={() => searchRef.current?.close()}
                    className="block border-b border-[#ddd] py-3 text-inherit no-underline hover:underline"
                  >
                    {hit.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 py-3 text-sm">No products found.</p>
          ))}
      </dialog>
    </>
  );
}
