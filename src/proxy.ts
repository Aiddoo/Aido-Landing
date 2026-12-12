import { type NextRequest, NextResponse } from "next/server";
import { parseInviteCodeFromPathname } from "@/features/invite/utils/invite-code";
import { isLocale, type Locale, localeCookieName } from "@/i18n/config";
import { getPreferredLocale } from "@/i18n/request-locale";
import { INVITE_LINK_PATTERN } from "@/lib/invite-link";

// 친구 초대 링크 /i/{코드}. 유효한 코드는 요청마다 그리는 /{locale}/invite/{코드}로,
// 형식이 틀린 코드는 정적 /{locale}/invite("잘못된 링크")로 보낸다.
const INVITE_PAGE_PATH = "/invite";

function isPublicFile(pathname: string): boolean {
  return /\.[a-zA-Z0-9]+$/.test(pathname);
}

function localeFromPathname(pathname: string): Locale | null {
  const segment = pathname.split("/")[1] ?? "";
  return isLocale(segment) ? segment : null;
}

function applyLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(localeCookieName, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/.well-known") ||
    isPublicFile(pathname)
  ) {
    return NextResponse.next();
  }

  const localeInPath = localeFromPathname(pathname);

  if (localeInPath) {
    const response = NextResponse.next();
    applyLocaleCookie(response, localeInPath);
    return response;
  }

  const targetLocale = getPreferredLocale({
    cookieLocale: request.cookies.get(localeCookieName)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const targetUrl = request.nextUrl.clone();
  if (INVITE_LINK_PATTERN.test(pathname)) {
    // 주소창은 /i/{코드}로 둔다. 코드는 정규화(대문자·하이픈 제거)한 값만 rewrite 대상에 싣는다.
    const code = parseInviteCodeFromPathname(pathname);
    targetUrl.pathname =
      code == null
        ? `/${targetLocale}${INVITE_PAGE_PATH}`
        : `/${targetLocale}${INVITE_PAGE_PATH}/${code}`;
    targetUrl.search = "";
  } else {
    targetUrl.pathname =
      pathname === "/" ? `/${targetLocale}` : `/${targetLocale}${pathname}`;
  }

  const response = NextResponse.rewrite(targetUrl);
  if (request.cookies.get(localeCookieName)?.value !== targetLocale) {
    applyLocaleCookie(response, targetLocale);
  }
  // 같은 주소도 쿠키와 Accept-Language에 따라 다른 정적 문서를 선택한다.
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

// Next가 빌드 시 정적으로 읽는 설정이다. 같은 언어의 재방문과 미리 읽기는 Proxy를 건너뛴다.
export const config = {
  matcher: [
    "/((?!ko(?:/|$)|en(?:/|$)|api|_next|\\.well-known|.*\\..*).*)",
    {
      source: "/ko/:path*",
      missing: [
        { type: "cookie", key: "NEXT_LOCALE", value: "ko" },
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
    {
      source: "/en/:path*",
      missing: [
        { type: "cookie", key: "NEXT_LOCALE", value: "en" },
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
