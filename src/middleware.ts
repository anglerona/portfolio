import { NextResponse, type NextRequest } from "next/server";
import { getAllDesignSlugs } from "@/data/design";
import { MODE_COOKIE, STYLED_NOT_FOUND, isMode, modeFrom, publicPath, type Mode } from "@/data/mode";

/** Every page there is. Anything else gets the "Page not found" page. */
const PAGES = new Set([
  "/", "/about", "/code", "/design", "/resume", "/contact",
  ...getAllDesignSlugs().map((slug) => `/design/${slug}`),
]);

/**
 * Picks the Simple or Styled version of a page before it's sent, so nothing flashes.
 * `?mode=styled` (or simple) on any address switches mode, remembers it, then tidies the address.
 */
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();

  const switchTo = (mode: Mode) => {
    url.searchParams.delete("mode");
    const response = NextResponse.redirect(url);
    response.cookies.set(MODE_COOKIE, mode, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return response;
  };

  const asked = url.searchParams.get("mode");

  // The internal folder isn't a public address.
  if (publicPath(url.pathname) !== url.pathname) {
    url.pathname = publicPath(url.pathname);
    return switchTo(isMode(asked) ? asked : "styled");
  }

  if (isMode(asked)) return switchTo(asked);

  if (modeFrom(request.cookies.get(MODE_COOKIE)?.value) === "styled") {
    if (!PAGES.has(url.pathname)) {
      url.pathname = `/styled/${STYLED_NOT_FOUND}`;
      return NextResponse.rewrite(url, { status: 404 });
    }
    url.pathname = url.pathname === "/" ? "/styled" : `/styled${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  // Page addresses only: not files (they have a dot) or addresses starting with _ (Next.js and Vercel).
  matcher: ["/((?!_|.*\\..*).*)"],
};
