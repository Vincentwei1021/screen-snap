import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScreenCapture from "@/components/ScreenCapture";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ScreenCapture />
        <FAQ />
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">About ScreenSnapAI</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              ScreenSnapAI is a free website screenshot tool that captures pixel-perfect images of
              any webpage. Choose your viewport width, enable full-page mode, and download
              high-quality PNGs instantly. No sign-up, no watermarks, no tracking.
            </p>
          </div>
        </section>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "ScreenSnapAI",
            url: "https://screensnapai.dev",
            description: "Free online website screenshot tool. Capture any webpage as a high-quality PNG image instantly.",
            applicationCategory: "UtilityApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            browserRequirements: "Requires a modern web browser",
          }),
        }}
      />
    </>
  );
}
