import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() || "";
  const { pathname } = request.nextUrl;

  const isFounderSubdomain =
    host.startsWith("abhisekpani.") || host === "abhisekpani.nextscale.co.in";

  if (isFounderSubdomain && pathname === "/") {
    return NextResponse.rewrite(new URL("/about", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
