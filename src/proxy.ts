import { type NextRequest, NextResponse } from 'next/server';

import { InvitePolicy } from '@/features/invite/domains/invite.model';
import { isLocale, type Locale, localeCookieName } from '@/i18n/config';
import { getPreferredLocale } from '@/i18n/request-locale';
import { INVITE_LINK_PATTERN } from '@/lib/invite-link';

const LOCALE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const localeInPath = pathname.split('/')[1] ?? '';
  if (isLocale(localeInPath)) return withLocaleCookie(NextResponse.next(), localeInPath);

  const cookieLocale = request.cookies.get(localeCookieName)?.value;
  const locale = getPreferredLocale({
    cookieLocale,
    acceptLanguage: request.headers.get('accept-language'),
  });
  const response = NextResponse.rewrite(toLocalizedUrl(request, locale));
  // 같은 주소도 쿠키와 Accept-Language에 따라 다른 정적 문서를 고르므로 공유 캐시에 남기지 않는다.
  response.headers.set('Cache-Control', 'private, no-store');
  return cookieLocale === locale ? response : withLocaleCookie(response, locale);
}

/** 주소창은 그대로 두고 언어별 문서를 고른다. 초대 링크는 검증한 코드만 싣고 나머지 값은 버린다. */
function toLocalizedUrl({ nextUrl, url }: NextRequest, locale: Locale) {
  const { pathname, search } = nextUrl;
  if (INVITE_LINK_PATTERN.test(pathname)) {
    const code = InvitePolicy.parseCodeFromPathname(pathname);
    return new URL(code === null ? `/${locale}/invite` : `/${locale}/invite/${code}`, url);
  }
  return new URL(`/${locale}${pathname === '/' ? '' : pathname}${search}`, url);
}

function withLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(localeCookieName, locale, {
    path: '/',
    maxAge: LOCALE_COOKIE_MAX_AGE_SECONDS,
    sameSite: 'lax',
  });
  return response;
}

// Next가 빌드 때 정적으로 읽어 상수를 쓸 수 없다. 같은 언어의 재방문과 미리 읽기는 Proxy를 건너뛴다.
export const config = {
  matcher: [
    '/((?!ko(?:/|$)|en(?:/|$)|api|_next|\\.well-known|.*\\..*).*)',
    {
      source: '/ko/:path*',
      missing: [
        { type: 'cookie', key: 'NEXT_LOCALE', value: 'ko' },
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
    {
      source: '/en/:path*',
      missing: [
        { type: 'cookie', key: 'NEXT_LOCALE', value: 'en' },
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
