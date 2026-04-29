import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (url == null || url.trim().length === 0) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  if (!/^https?:\/\//i.test(url)) {
    return NextResponse.json({ error: "Only http/https urls are supported" }, { status: 400 });
  }

  try {
    const upstream = await fetch(url, {
      headers: {
        Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        "User-Agent": "TuciPreviewProxy/1.0"
      },
      cache: "no-store"
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: "Failed to fetch upstream image" }, { status: 502 });
    }

    const contentType = upstream.headers.get("content-type") ?? "application/octet-stream";
    const bytes = await upstream.arrayBuffer();

    return new NextResponse(bytes, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return NextResponse.json({ error: "Failed to load preview asset" }, { status: 502 });
  }
}
