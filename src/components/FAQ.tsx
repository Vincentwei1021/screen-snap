"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How does ScreenSnapAI work?",
    a: "Enter any URL and our server launches a real browser, navigates to the page, waits for it to load, and captures a pixel-perfect screenshot. The image is returned as a high-quality PNG you can download instantly.",
  },
  {
    q: "Is ScreenSnapAI free?",
    a: "Yes, completely free with no sign-up. Capture as many screenshots as you need — no watermarks, no limits.",
  },
  {
    q: "What viewport widths are available?",
    a: "Choose from 320px (mobile), 768px (tablet), 1024px (laptop), 1280px (desktop), or 1920px (Full HD). This lets you preview how a website looks on different devices.",
  },
  {
    q: "What does 'Full page screenshot' mean?",
    a: "By default, we capture only the visible viewport (above the fold). Enable full page mode to capture the entire scrollable page from top to bottom — great for long landing pages or documentation.",
  },
  {
    q: "How long does a screenshot take?",
    a: "Typically 3-8 seconds depending on the target website's loading speed. Complex pages with lots of images or JavaScript may take a bit longer.",
  },
  {
    q: "Can I screenshot password-protected pages?",
    a: "No. ScreenSnapAI can only capture publicly accessible pages. Pages behind logins, paywalls, or authentication cannot be reached.",
  },
  {
    q: "What format are the screenshots?",
    a: "All screenshots are captured as high-quality PNG images with no compression artifacts. The file size depends on the page content and viewport size.",
  },
  {
    q: "Is my data stored?",
    a: "No. Screenshots are generated on-the-fly and returned directly to your browser. We don't store the URLs you enter or the screenshots we generate.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-gray-900">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm font-medium text-gray-900 sm:text-base">{faq.q}</span>
                <svg className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="border-t border-gray-100 px-5 pb-4 pt-3">
                  <p className="text-sm leading-relaxed text-gray-600">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
