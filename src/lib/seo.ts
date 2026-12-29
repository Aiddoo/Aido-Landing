import type { Metadata } from 'next';

import type { Locale, Localized } from '@/i18n/config';
import type { IndexablePath } from '@/lib/public-routes';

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
export const API_URL = 'https://api.aido.kr';

/** 메타데이터와 사이트맵이 함께 쓰는 hreflang */
export function languageAlternates(path: IndexablePath) {
  return {
    ko: `${SITE_URL}/ko${path}`,
    en: `${SITE_URL}/en${path}`,
    'x-default': `${SITE_URL}/ko${path}`,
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
