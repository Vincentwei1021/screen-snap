import AdBanner from "@/components/AdBanner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScreenCapture from "@/components/ScreenCapture";
import HowTo from "@/components/HowTo";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import DevToolsNav from "@/components/DevToolsNav";

/* ── FAQ data (shared between component + JSON-LD) ── */
const faqItems = [
  {
    q: "How does this website screenshot generator work?",
    a: "Enter any URL and our server launches a real headless browser, navigates to the page, waits for it to fully load, and captures a pixel-perfect screenshot. The image is returned as a high-quality PNG you can download instantly.",
  },
  {
    q: "Is this screenshot tool free?",
    a: "Yes, completely free with no sign-up. Capture as many screenshots as you need \u2014 no watermarks, no limits, no hidden fees.",
  },
  {
    q: "What viewport widths are available?",
    a: "Choose from 320px (mobile), 768px (tablet), 1024px (laptop), 1280px (desktop), or 1920px (Full HD). This lets you preview how any website looks on different devices.",
  },
  {
    q: "What does \u0027Full page screenshot\u0027 mean?",
    a: "By default, we capture only the visible viewport (above the fold). Enable full-page mode to capture the entire scrollable page from top to bottom \u2014 great for long landing pages, documentation, or portfolios.",
  },
  {
    q: "How long does a screenshot take?",
    a: "Typically 3\u20138 seconds depending on the target website\u0027s loading speed. Complex pages with lots of images or JavaScript may take a bit longer.",
  },
  {
    q: "Can I screenshot password-protected pages?",
    a: "No. ScreenSnap can only capture publicly accessible pages. Pages behind logins, paywalls, or authentication cannot be reached.",
  },
  {
    q: "What format are the screenshots?",
    a: "All screenshots are captured as high-quality PNG images with no compression artifacts. The file size depends on the page content and viewport size.",
  },
  {
    q: "Is my data stored?",
    a: "No. Screenshots are generated on-the-fly and returned directly to your browser. We don\u0027t store the URLs you enter or the screenshots we generate.",
  },
];

/* ── JSON-LD: WebApplication ── */
const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ScreenSnap",
  url: "https://screenshot.toolboxlite.com",
  description:
    "Free online website screenshot generator. Capture any webpage as a high-quality PNG image with custom viewport widths and full-page mode.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  browserRequirements: "Requires a modern web browser",
};

/* ── JSON-LD: FAQPage ── */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

/* ── JSON-LD: HowTo ── */
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Take a Website Screenshot Online for Free",
  description:
    "Follow these simple steps to capture a high-quality screenshot of any website using ScreenSnap \u2014 a free online screenshot tool.",
  step: [
    {
      "@type": "HowToStep",
      name: "Enter the website URL",
      text: "Type or paste the URL of any publicly accessible webpage you want to screenshot into the input field.",
    },
    {
      "@type": "HowToStep",
      name: "Customize your capture",
      text: "Choose a viewport width (mobile, tablet, laptop, desktop, or Full HD) and optionally enable full-page mode to capture the entire scrollable page.",
    },
    {
      "@type": "HowToStep",
      name: "Capture and download",
      text: "Click the Capture button. Our server renders the page in a real browser and returns a pixel-perfect PNG screenshot you can download instantly.",
    },
  ],
  tool: { "@type": "HowToTool", name: "ScreenSnap \u2014 Free Website Screenshot Generator" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AdBanner className="mx-auto max-w-5xl px-4 py-4" />
        <ScreenCapture />
        <HowTo />

        {/* Features section */}
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-gray-900">
              Why Use Our Website Screenshot Generator?
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: "\uD83D\uDDA5\uFE0F",
                  title: "Any Website, Any Size",
                  desc: "Capture any publicly accessible webpage at five viewport widths \u2014 from 320px mobile to 1920px Full HD. Perfect for responsive design testing.",
                },
                {
                  icon: "\uD83D\uDCF0",
                  title: "Full-Page Capture",
                  desc: "Enable full-page mode to screenshot the entire scrollable page from top to bottom \u2014 ideal for long landing pages, portfolios, and documentation.",
                },
                {
                  icon: "\u2728",
                  title: "Pixel-Perfect PNG",
                  desc: "Every screenshot is a high-quality PNG with no compression artifacts or watermarks. Download and use it anywhere \u2014 presentations, reports, or social media.",
                },
                {
                  icon: "\uD83D\uDD12",
                  title: "Private & Free",
                  desc: "No sign-up, no data stored, no tracking. Our free screenshot tool processes everything on-the-fly and returns the image directly to your browser.",
                },
              ].map((f) => (
                <div key={f.title} className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
                  <div className="mb-3 text-3xl">{f.icon}</div>
                  <h3 className="mb-2 text-base font-semibold text-gray-900">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQ items={faqItems} />

        {/* About — keyword-rich */}
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              About ScreenSnap
            </h2>
            <div className="mt-4 space-y-4 text-gray-600 leading-relaxed text-left sm:text-center">
              <p>
                <strong>ScreenSnap</strong> is a <strong>free screenshot tool online</strong>{" "}
                that lets you capture pixel-perfect images of any website. Whether you need a
                quick snapshot for a presentation, a full-page capture for documentation, or a
                mobile preview for responsive design testing \u2014 our{" "}
                <strong>website screenshot generator</strong> handles it all in seconds.
              </p>
              <p>
                Under the hood, we launch a real headless browser to render each page exactly as
                a visitor would see it \u2014 including JavaScript, web fonts, and dynamic content.
                Choose from five viewport widths, toggle full-page mode, and download a
                high-quality <strong>PNG screenshot</strong> with no watermarks or compression.
              </p>
              <p>
                Unlike browser extensions that only capture your own screen, ScreenSnap works
                entirely server-side. Just paste a URL and get a screenshot \u2014 no installs, no
                sign-ups, no tracking. It\u0027s the fastest way to{" "}
                <strong>screenshot any website free</strong> from any device.
              </p>
            </div>
          </div>
        </section>
        <DevToolsNav currentSlug="screen-snap" />
        <AdBanner className="mx-auto max-w-5xl px-4 py-6" />
      </main>
      <Footer />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
    </>
  );
}
