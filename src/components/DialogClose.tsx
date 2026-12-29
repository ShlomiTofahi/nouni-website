"use client";

/*
 * The one dialog close (×) button, used by every dialog/popup
 * (design unity). The glyph sits flush with the dialog content
 * edge below it — same vertical line, no inset — while the touch
 * target stays 44px and the keyboard focus ring still shows.
 * The × is always on the left, on every dialog on the site.
 */
export default function DialogClose({
  label = "סגירה",
  onClick,
  type = "button",
}: {
  label?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      aria-label={label}
      onClick={onClick}
      dir="ltr"
      className="flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-start border-0 bg-transparent p-0 text-xl leading-none"
    >
      ×
    </button>
  );
}
