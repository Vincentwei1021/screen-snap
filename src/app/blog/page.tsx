import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog | ScreenSnapAI",
  description: "Guides on website screenshots, visual testing tools, and documentation workflows for developers and designers.",
  alternates: { canonical: "/blog" },
};

const posts = [
  {
    slug: "website-screenshot-guide",
    title: "How to Take Full-Page Website Screenshots for Documentation",
    excerpt: "Learn how to capture full-page website screenshots reliably — including handling dynamic content, lazy-loaded images, and choosing the right format.",
    date: "2026-03-10",
  },
  {
    slug: "screenshot-tools-2026",
    title: "Best Website Screenshot Tools for Developers in 2026",
    excerpt: "A practical comparison of browser built-ins, online tools, and programmatic options (Playwright, Puppeteer) — and when to use each.",
    date: "2026-03-08",
  },
];

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Blog</h1>
          <p className="mt-2 text-gray-600">Guides on website screenshots, visual testing, and documentation tools.</p>
          <div className="mt-10 space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <time className="text-xs font-medium text-gray-400">{post.date}</time>
                <h2 className="mt-2 text-xl font-bold text-gray-900">
                  <Link href={`/blog/${post.slug}`} className="hover:text-violet-600">{post.title}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-3 inline-block text-sm font-semibold text-violet-600 hover:text-violet-700">Read more →</Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
