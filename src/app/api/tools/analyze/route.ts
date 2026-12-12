import { NextResponse } from "next/server";
import { auditWebsiteUrl } from "@/lib/url-audit";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { urls?: unknown };
    if (!Array.isArray(body?.urls) || body.urls.length === 0 || body.urls.length > 2) {
      return NextResponse.json({ error: "Provide 1 or 2 valid website URLs." }, { status: 400 });
    }
    const urls = body.urls.map((u) => (typeof u === "string" ? u.trim() : ""));
    if (urls.some((u) => !u)) {
      return NextResponse.json({ error: "Website URL cannot be empty." }, { status: 400 });
    }
    const results = await Promise.all(urls.map(auditWebsiteUrl));
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
