import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://screensnapai.dev";

export const metadata: Metadata = {
  title: "Free Screenshot Tool Online | Website Screenshot Generator",
  description:
    "Capture any website as a high-quality PNG — free screenshot tool online. Custom viewport widths, full-page capture, no sign-up. The best website screenshot generator.",
  keywords: [
    "free screenshot tool online",
    "website screenshot generator",
    "screenshot any website free",
    "url to image",
    "webpage capture tool",
    "capture webpage as image",
    "full page screenshot free",
    "website to png",
    "online screenshot tool",
    "website screenshot online",
    "url to screenshot",
  ],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free Screenshot Tool Online | Website Screenshot Generator",
    description:
      "Capture any website as a high-quality PNG screenshot instantly — free online, no sign-up.",
    url: siteUrl,
    siteName: "ScreenSnapAI",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "ScreenSnapAI — Free Website Screenshot Tool Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Screenshot Tool Online | Website Screenshot Generator",
    description:
      "Capture any website as a high-quality PNG screenshot instantly — free online, no sign-up.",
    images: [`${siteUrl}/og-image.png`],
  },
  robots: { index: true, follow: true },
  other: {
    "theme-color": "#7c3aed",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-white text-gray-900`}>{children}</body>
    </html>
  );
}
