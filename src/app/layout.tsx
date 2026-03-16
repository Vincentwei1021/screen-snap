import FeedbackWidget from "@/components/FeedbackWidget";
import Script from "next/script";
import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-heading", weight: ["400","500","600","700","800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://screenshot.toolboxlite.com";

export const metadata: Metadata = {
  title: "Free Screenshot Tool Online — Capture Any Website | ScreenSnap",
  description: "Take full-page screenshots of any website instantly. Custom viewport sizes, high-resolution captures. Free, no sign-up required.",
  keywords: ["screenshot tool", "website screenshot", "capture website", "web page screenshot", "screenshot online free"],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: { title: "Free Screenshot Tool | ScreenSnap", description: "Capture any website in one click. Free and fast.", url: siteUrl, siteName: "ScreenSnap", type: "website" },
  twitter: { card: "summary_large_image", title: "Free Screenshot Tool | ScreenSnap", description: "Screenshot any website instantly — free, no sign-up." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5881105388002876" crossOrigin="anonymous" strategy="afterInteractive" />
      </head>
      <body className={`${sora.variable} ${inter.variable} font-sans antialiased bg-gray-50 text-gray-900`}>{children}<FeedbackWidget /></body>
    </html>
  );
}
