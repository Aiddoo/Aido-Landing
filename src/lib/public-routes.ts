import {
  featureGuidePath,
  featureGuideSlugs,
} from '@/features/feature-guides/data/feature-guide-routes';
import { releaseHighlightPaths } from '@/features/updates/data/release-highlight-paths';
import type { Locale } from '@/i18n/config';

import { INVITE_LINK_PATTERN, INVITE_CODE_PATH_PATTERN } from './invite-link';

export const publicPaths = [
  '',
  '/features',
  '/compare',
  '/patch-notes',
  '/terms',
  '/privacy',
  '/account-deletion',
  '/invite',
  ...featureGuideSlugs.map(featureGuidePath),
  ...releaseHighlightPaths,
] as const;

export type PublicPath = (typeof publicPaths)[number];
export type IndexablePath = Exclude<PublicPath, '/invite'>;

// 모든 초대 주소는 언어나 별칭과 관계없이 코드를 버리고 집계한다.
export function getPublicPath(pathname: string): PublicPath | null {
  if (INVITE_LINK_PATTERN.test(pathname) || INVITE_CODE_PATH_PATTERN.test(pathname))
    return '/invite';
  const path = pathname.replace(/^\/(ko|en)(?=\/|$)/, '').replace(/\/$/, '');
  return publicPaths.find((item) => item === path) ?? null;
}

export function localizedPath(locale: Locale, path: PublicPath): `/${Locale}${PublicPath}` {
  return `/${locale}${path}`;
}

/** 모든 공개 페이지 바닥글의 앱 내려받기 영역 */
export const DOWNLOAD_ID = 'download';

export function sanitizeAnchor(hash: string) {
  return /^#[a-zA-Z][a-zA-Z0-9_-]{0,100}$/.test(hash) ? hash : '';
}
