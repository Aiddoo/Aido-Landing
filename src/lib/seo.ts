import type { Metadata, ResolvingMetadata } from 'next';

import type { Locale, Localized } from '@/i18n/config';
import type { IndexablePath, PublicPath } from '@/lib/public-routes';

export const SITE_URL = 'https://aido.kr';
export const SITE_NAME = 'Aido';
export const brandNames: Localized<string> = { ko: '아이두', en: SITE_NAME };

export const structuredDataIds = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  app: `${SITE_URL}/#app`,
};

export const APP_STORE_ID = '6757722325';
export const ANDROID_APP_ID = 'com.aido.mobile';

/** 한국어는 기존 한국 스토어를 유지하고 영어는 특정 국가로 고정하지 않는다. */
const appStoreUrls: Localized<string> = {
  ko: `https://apps.apple.com/kr/app/id${APP_STORE_ID}`,
  en: `https://apps.apple.com/app/id${APP_STORE_ID}`,
};

export type StoreLinks = {
  appStore: string;
  googlePlay: string;
};

export function getStoreLinks(locale: Locale): StoreLinks {
  const appStore = new URL(appStoreUrls[locale]);
  appStore.searchParams.set('l', locale);

  const googlePlay = new URL('https://play.google.com/store/apps/details');
  googlePlay.searchParams.set('id', ANDROID_APP_ID);
  googlePlay.searchParams.set('hl', locale);

  return { appStore: appStore.href, googlePlay: googlePlay.href };
}

/** 웹에서 누르는 다운로드 버튼에만 캠페인을 붙인다. */
export function getDownloadLinks(locale: Locale): StoreLinks {
  const links = getStoreLinks(locale);
  const googlePlay = new URL(links.googlePlay);
  googlePlay.searchParams.set('pcampaignid', 'web_share');

  return { appStore: links.appStore, googlePlay: googlePlay.href };
}

export const INSTAGRAM_URL = 'https://www.instagram.com/aiddoo_official/';
export const YOUTUBE_URL = 'https://www.youtube.com/@aidoapp';
/** 공식 링크 모음(moyeo). 푸터 링크와 JSON-LD sameAs가 함께 쓴다. */
export const LINK_HUB_URL = 'https://moyeo.io/@aido.app';
/** 아이두 API 서버. 초대 미리보기처럼 공개된 읽기 전용 엔드포인트만 브라우저에서 호출한다. */
export const API_URL = 'https://api.aido.kr';

/** 메타데이터와 사이트맵이 함께 쓰는 hreflang */
export function languageAlternates(path: IndexablePath) {
  return {
    ko: `${SITE_URL}/ko${path}`,
    en: `${SITE_URL}/en${path}`,
    'x-default': `${SITE_URL}/ko${path}`,
  };
}

export function describeCover(parent: Awaited<ResolvingMetadata>, alt: string) {
  const image = parent.openGraph?.images?.[0];
  if (typeof image !== 'object' || !('url' in image))
    throw new Error('Missing opengraph-image for detail page');
  return { ...image, alt };
}

type SocialMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  /** 로케일 세그먼트를 제외한 경로. 홈은 "", 그 외 "/patch-notes" 형태 */
  path: PublicPath;
  /** Next.js가 같은 폴더의 opengraph-image를 쓰려면 images 키를 생략해야 한다. */
  socialImage?: 'file' | ReturnType<typeof describeCover>;
};

// Next.js 메타데이터는 openGraph/twitter를 부모와 딥 머지하지 않고 통째로
// 교체한다. 하위 페이지가 og:url/og:title만 바꾸려 해도 완전한 객체가
// 필요하므로, 여기서 페이지별 완성본을 만들어 공유한다.
export function buildSocialMetadata({
  locale,
  title,
  description,
  path,
  socialImage,
}: SocialMetadataInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = socialImage ?? {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: title,
    type: 'image/png',
  };
  const imageFields = image === 'file' ? {} : { images: [image] };
  return {
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}${path}`,
      siteName: SITE_NAME,
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
      alternateLocale: locale === 'ko' ? 'en_US' : 'ko_KR',
      ...imageFields,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...imageFields,
    },
  };
}

export const IS_PREVIEW = process.env.VERCEL_ENV === 'preview';
export const SEARCH_ROBOTS: Metadata['robots'] = {
  index: !IS_PREVIEW,
  follow: true,
  googleBot: {
    index: !IS_PREVIEW,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

export function brandedTitle(title: string) {
  const mentionsBrand = title.toLowerCase().split(/\W+/).includes(SITE_NAME.toLowerCase());
  return mentionsBrand ? title : `${title} | ${SITE_NAME}`;
}

type PageMetadataInput = SocialMetadataInput & {
  path: IndexablePath;
  socialTitle?: string;
  socialDescription?: string;
};

export function buildPageMetadata({
  title,
  description,
  socialTitle = title,
  socialDescription = description,
  ...page
}: PageMetadataInput): Metadata {
  const { locale, path } = page;
  return {
    title: { absolute: brandedTitle(title) },
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}${path}`,
      languages: languageAlternates(path),
      types: { 'application/rss+xml': `${SITE_URL}/${locale}/feed.xml` },
    },
    robots: SEARCH_ROBOTS,
    ...buildSocialMetadata({
      ...page,
      title: socialTitle,
      description: socialDescription,
    }),
  };
}
