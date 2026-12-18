import type { Metadata } from "next";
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
      <body>{children}</body>
    </html>
  );
}
