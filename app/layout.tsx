import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/catalog";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ToolHub – Free Online Calculators & Converters",
    template: "%s | ToolHub",
  },
  description:
    "Free browser-based calculators, unit converters, and practical travel & property guides for India and everyday use. No app download or signup needed.",
  authors: [{ name: "Mokshith Naik", url: `${SITE_URL}/about` }],
  creator: "Mokshith Naik",
  publisher: "ToolHub",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "ToolHub",
    title: "ToolHub – Free Online Calculators & Converters",
    description:
      "Free browser-based utilities — Fuel Cost Calculator, Land Area Converter, GST & Loan EMI Calculators, Word Counter, Speed Converter, and guides.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "ToolHub – Free Online Calculators & Converters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ToolHub – Free Online Calculators & Converters",
    description:
      "Free browser-based calculators, unit converters, and practical guides with zero signup.",
    images: [OG_IMAGE_URL],
  },
  verification: {
    google: "qk9xEIeGpX5Z5Z803Jp8ldukwLorCNyTzxoUTAsiAwg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="font-sans bg-gray-950 text-gray-100 min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9344860798906442"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
