import { NextRequest, NextResponse } from "next/server";

const locales = ["sv", "no", "en"];
const defaultLocale = "en";

function getLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());

  for (const lang of preferred) {
    if (lang === "nb" || lang === "nn") return "no"; // bokmål/nynorsk → norska
    if (locales.includes(lang)) return lang;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Kör inte på Next.js interna filer, API-rutter eller filer med filändelse (bilder osv.)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
