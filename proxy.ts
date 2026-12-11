import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const rawHost = request.headers.get("host") ?? "";
  const host = rawHost.split(":")[0]?.toLowerCase() ?? "";
  const { pathname } = request.nextUrl;
  const hasTrailingSlash = pathname.length > 1 && pathname.endsWith("/");
  const cleanPathname = hasTrailingSlash ? pathname.replace(/\/+$/, "") : pathname;

  if (host === "www.toolhub.org.in") {
    const target = new URL(request.url);
    target.protocol = "https:";
    target.hostname = "toolhub.org.in";
    target.port = "";
    target.pathname = cleanPathname;
    return NextResponse.redirect(target, 308);
  }

  if (hasTrailingSlash) {
    const target = new URL(request.url);
    target.pathname = cleanPathname;
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
