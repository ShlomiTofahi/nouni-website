import type { Metadata } from "next";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOUNI — A little more than basic.",
  description: "Thoughtfully designed basics for little ones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div id="site-content">{children}</div>
        <AccessibilityWidget />
      </body>
    </html>
  );
}
