import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const RESPONSE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  Pragma: "no-cache",
  Expires: "0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

function applyHeaders(response: NextResponse): NextResponse {
  for (const [key, value] of Object.entries(RESPONSE_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
}

/**
 * Keeps `/` rendering the maintenance screen with strict no-store and noindex headers,
 * lets `/robots.txt` allow crawling so Googlebot observes deindexing signals,
 * and serves HTTP 410 Gone + maintenance screen for any removed legacy path (e.g. `/struktur`).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/favicon.ico") {
    return new NextResponse(null, {
      status: 204,
      headers: RESPONSE_HEADERS,
    });
  }

  if (pathname === "/robots.txt" || pathname === "/") {
    return applyHeaders(NextResponse.next());
  }

  return applyHeaders(
    NextResponse.rewrite(new URL("/", request.url), {
      status: 410,
    })
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
