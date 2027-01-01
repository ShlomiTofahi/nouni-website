"use client";

import { useEffect } from "react";

/*
 * While any modal dialog is open, the site behind it must not
 * scroll or receive touch (Shlomi, 2027-01-01). Native <dialog>
 * showModal() already makes the background inert; this adds the
 * scroll lock, including iOS Safari where overflow:hidden alone
 * does not stop touch scrolling: the body is fixed in place and
 * touch/wheel gestures outside the open dialog are swallowed.
 * The dialog itself still scrolls internally. Closing the last
 * dialog restores the exact scroll position; stacked dialogs
 * keep the lock until all of them close.
 */
export default function DialogScrollLock() {
  useEffect(() => {
    let locked = false;
    let savedScrollY = 0;
    let savedBodyStyle = "";
    let savedHtmlOverflow = "";

    const openDialogs = () =>
      document.querySelectorAll<HTMLDialogElement>("dialog[open]");

    const onTouchMove = (event: TouchEvent) => {
      const target = event.target as Element | null;
      const dialog = target?.closest?.("dialog[open]");
      /* Allow scrolling inside a dialog that can actually scroll —
         either the dialog itself, or a scrollable region inside it
         (the cart drawer: fixed title/footer, items scroll in the
         middle, so the dialog itself never scrolls).
         overscroll-behavior: contain stops chaining to the page.
         Everywhere else (backdrop, background, a dialog whose
         content fits) the gesture must not move the site. */
      if (dialog) {
        let node: Element | null = target;
        while (node && node !== dialog.parentElement) {
          if (
            node.scrollHeight > node.clientHeight &&
            (node === dialog ||
              /(auto|scroll)/.test(getComputedStyle(node).overflowY))
          )
            return;
          node = node.parentElement;
        }
      }
      event.preventDefault();
    };

    const onWheel = (event: WheelEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.("dialog[open]")) return;
      event.preventDefault();
    };

    const lock = () => {
      if (locked) return;
      locked = true;
      savedScrollY = window.scrollY;
      savedBodyStyle = document.body.style.cssText;
      savedHtmlOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedScrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.body.style.overscrollBehavior = "none";
      document.addEventListener("touchmove", onTouchMove, {
        passive: false,
      });
      document.addEventListener("wheel", onWheel, { passive: false });
    };

    const unlock = () => {
      if (!locked) return;
      locked = false;
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("wheel", onWheel);
      document.documentElement.style.overflow = savedHtmlOverflow;
      document.body.style.cssText = savedBodyStyle;
      window.scrollTo(0, savedScrollY);
    };

    const sync = () => {
      if (openDialogs().length > 0) lock();
      else unlock();
    };

    const observer = new MutationObserver(sync);
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    sync();

    return () => {
      observer.disconnect();
      unlock();
    };
  }, []);

  return null;
}
