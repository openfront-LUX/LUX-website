import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PlayerQuickViewDrawer } from "@/components/shared/PlayerQuickViewDrawer";
import "./globals.css";

const inter = localFont({
  src: "../styles/fonts/inter.ttf",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const marcellus = localFont({
  src: "../styles/fonts/marcellus.ttf",
  variable: "--font-marcellus",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LUX · OpenFront Clan",
    template: "%s · LUX",
  },
  description:
    "Unofficial LUX clan portal for OpenFront statistics, events, and recruitment.",
  icons: {
    icon: "/images/lux.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${marcellus.variable}`}
    >
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="lux-shell flex-1 py-6 md:py-10">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <PlayerQuickViewDrawer />
        </Suspense>
      </body>
    </html>
  );
}
