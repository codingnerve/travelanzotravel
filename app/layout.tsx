import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { BRAND_NAME } from "./data/homepage";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_DESCRIPTION = `Compare flexible flight routes, plan with confidence, and connect 24/7 with real ${BRAND_NAME} travel advisors from search to booking.`;

const BRAND_LOGO = {
  url: "/brand/travelanzo-travel-logo-white-bg.png",
  width: 1200,
  height: 307,
  alt: "TravelanzoTravel – Plan • Book • Explore",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://travelanzotravel.com"),
  title: `${BRAND_NAME} — Fly Smarter With Real Human Travel Support`,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "TravelanzoTravel",
    description: SITE_DESCRIPTION,
    images: [BRAND_LOGO],
  },
  twitter: {
    card: "summary_large_image",
    images: [BRAND_LOGO.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-linen text-ink selection:bg-terracotta/20 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
