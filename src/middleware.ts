import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const response = NextResponse.next();

  if (sp.has("q") || sp.has("search_term_string")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/", "/coupon"],
};
