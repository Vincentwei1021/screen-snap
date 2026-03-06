"use client";

import { useState } from "react";

interface ScreenshotResult {
  base64: string;
  width: number;
  height: number;
  url: string;
}

export default function ScreenCapture() {
  const [url, setUrl] = useState("");
  const [width, setWidth] = useState(1280);
  const [fullPage, setFullPage] = useState(false);
  const [result, setResult] = useState<ScreenshotResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const capture = async () => {
    const trimmed = url.trim();
    if (!trimmed) { setError("Please enter a URL"); return; }
    try { new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`); } catch { setError("Please enter a valid URL"); return; }

    const finalUrl = trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/screenshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: finalUrl, width, fullPage }),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.error || "Screenshot failed");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = `data:image/png;base64,${result.base64}`;
    a.download = `screenshot-${new URL(result.url).hostname}.png`;
    a.click();
  };

  return (
    <section id="capture" className="px-4 py-12 sm:px-6 sm:py-16">
      <h2 className="sr-only">Website Screenshot Capture Tool</h2>
      <div className="mx-auto max-w-4xl">
        {/* Input row */}
        <div className="flex gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && capture()}
            placeholder="https://example.com"
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm transition-colors focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          />
          <button
            onClick={capture}
            disabled={loading}
            className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                Capturing…
              </span>
            ) : "📸 Capture"}
          </button>
        </div>

        {/* Options */}
        <div className="mt-4 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <label htmlFor="snap-width" className="text-sm font-medium text-gray-700">Width:</label>
            <select
              id="snap-width"
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            >
              <option value={320}>320px (Mobile)</option>
              <option value={768}>768px (Tablet)</option>
              <option value={1024}>1024px (Laptop)</option>
              <option value={1280}>1280px (Desktop)</option>
              <option value={1920}>1920px (Full HD)</option>
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={fullPage}
              onChange={(e) => setFullPage(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500"
            />
            <span className="text-sm font-medium text-gray-700">Full page screenshot</span>
          </label>
        </div>

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

        {/* Loading skeleton */}
        {loading && (
          <div className="mt-8 animate-pulse rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-8">
            <div className="flex flex-col items-center gap-3">
              <svg className="h-10 w-10 animate-spin text-violet-400" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              <p className="text-sm text-gray-500">Capturing screenshot… this may take a few seconds</p>
            </div>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">{result.url}</span>
                <span className="ml-3">{result.width} × {result.height}px</span>
              </div>
              <button
                onClick={download}
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-violet-700"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Download PNG
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-lg">
              <img
                src={`data:image/png;base64,${result.base64}`}
                alt={`Screenshot of ${result.url}`}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
