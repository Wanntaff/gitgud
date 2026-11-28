import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const NO_CACHE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  Pragma: "no-cache",
  Expires: "0",
};

/**
 * Ensures all non-asset routes resolve cleanly to the single maintenance page
 * with strict no-store cache headers.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/favicon.ico") {
    return new NextResponse(null, {
      status: 204,
      headers: NO_CACHE_HEADERS,
    });
  }

  if (pathname !== "/") {
    return NextResponse.redirect(new URL("/", request.url), {
      status: 307,
      headers: NO_CACHE_HEADERS,
    });
  }

  const response = NextResponse.next();
  for (const [key, value] of Object.entries(NO_CACHE_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
