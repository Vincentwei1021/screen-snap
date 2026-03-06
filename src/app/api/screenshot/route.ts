import { NextRequest, NextResponse } from "next/server";

const TOOLBOX_URL = process.env.TOOLBOX_API_URL || "http://localhost:3100";
const TOOLBOX_KEY = process.env.TOOLBOX_API_KEY || "test-key-123";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, width = 1280, fullPage = false } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json({ success: false, error: "url is required" }, { status: 400 });
    }

    try { new URL(url); } catch {
      return NextResponse.json({ success: false, error: "Invalid URL format" }, { status: 400 });
    }

    const clampedWidth = Math.min(1920, Math.max(320, Number(width) || 1280));

    const res = await fetch(`${TOOLBOX_URL}/v1/screenshot`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOOLBOX_KEY}`,
      },
      body: JSON.stringify({ url, width: clampedWidth, fullPage: Boolean(fullPage) }),
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return NextResponse.json(
        { success: false, error: errData.error?.message || "Screenshot service error" },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ success: false, error: "Screenshot failed. Please try again." }, { status: 500 });
  }
}
