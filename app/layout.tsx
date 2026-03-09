import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Al-Khadij Fashion",
  description:
    "Al-Khadij Fashion is a premium modest fashion house presenting luxury abayas, bespoke tailoring, and elevated hijabs through an opulent minimalist lens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable} font-sans`}>
        <div className="relative overflow-x-clip">
          <SiteHeader />
          <main className="min-h-screen pt-24 md:pt-28">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
