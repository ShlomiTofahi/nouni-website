"use client";

import { useEffect } from "react";

/*
 * Tracks how the user is navigating so the visible focus outline only
 * appears for keyboard users (accessibility), never on touch/mouse —
 * including the programmatic focus a native <dialog> gives its first
 * button (the ×) when a popup is opened by tapping.
 * CSS in globals.css keys off the `kbd-focus` class on <html>.
 */
export default function FocusModality() {
  useEffect(() => {
    const root = document.documentElement;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        root.classList.add("kbd-focus");
      }
    };
    const onPointerDown = () => {
      root.classList.remove("kbd-focus");
    };

    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("touchstart", onPointerDown, {
      capture: true,
      passive: true,
    });
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("touchstart", onPointerDown, true);
    };
  }, []);

  return null;
}
