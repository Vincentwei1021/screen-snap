import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog | ScreenSnapAI",
  description: "Tips on website screenshots, visual testing, and web design reviews.",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="flex min-h-[60vh] items-center justify-center px-4 py-16">
        <div className="text-center">
          <div className="mb-4 inline-block rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-700">Coming Soon</div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">ScreenSnapAI Blog</h1>
          <p className="mt-3 text-lg text-gray-600">Guides on visual testing, responsive design, and screenshot automation. Stay tuned!</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
