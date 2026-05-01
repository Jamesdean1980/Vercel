import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const COMING_SOON = "/coming-soon";

/** File-like public paths (so /images/… and *.ico don’t get redirected). */
const hasFileExtension = /\.[a-z0-9]+$/i;

function isAllowedPath(pathname: string): boolean {
  if (pathname === "/") return true;
  if (pathname === COMING_SOON || pathname.startsWith(`${COMING_SOON}/`)) return true;
  return false;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next")) return NextResponse.next();
  if (pathname.startsWith("/api")) return NextResponse.next();
  if (pathname.startsWith("/images/")) return NextResponse.next();
  if (hasFileExtension.test(pathname)) return NextResponse.next();

  if (isAllowedPath(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = COMING_SOON;
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
