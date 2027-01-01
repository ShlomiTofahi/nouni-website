import type { Metadata } from "next";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import DialogScrollLock from "@/components/DialogScrollLock";
import FocusModality from "@/components/FocusModality";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | NOUNI",
  },
  description: siteDescription,
  applicationName: siteName,
  category: "baby clothing",
  keywords: [
    "NOUNI",
    "baby rompers",
    "baby basics",
    "baby clothing",
    "newborn clothing",
    "בגדי תינוקות",
    "אוברול לתינוק",
    "בגדי בייסיק לתינוקות",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IL",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/hero.jpg",
        width: 614,
        height: 614,
        alt: "Baby wearing the red and white NOUNI romper",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div id="site-content">
          {/* Header/footer/search/bag render once here, never per page. */}
          <SiteShell>{children}</SiteShell>
        </div>
        <FocusModality />
        <DialogScrollLock />
        <AccessibilityWidget />
      </body>
    </html>
  );
}
