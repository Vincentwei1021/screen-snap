import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://screensnapai.dev";

export const metadata: Metadata = {
  title: "Screenshot Any Website Free Online | ScreenSnapAI",
  description:
    "Capture high-quality screenshots of any webpage instantly. Enter a URL, customize width, and download PNG — free, no sign-up required.",
  keywords: [
    "website screenshot online",
    "screenshot any website free",
    "url to image",
    "webpage capture tool",
    "website screenshot generator",
    "capture webpage as image",
    "full page screenshot",
    "website to png",
  ],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Screenshot Any Website Free Online | ScreenSnapAI",
    description: "Capture high-quality screenshots of any webpage instantly — free, no sign-up.",
    url: siteUrl,
    siteName: "ScreenSnapAI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Screenshot Any Website Free | ScreenSnapAI",
    description: "Capture high-quality screenshots of any webpage instantly — free, no sign-up.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-white text-gray-900`}>{children}</body>
    </html>
  );
}
