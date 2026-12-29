import {
  featureGuidePath,
  featureGuideSlugs,
} from '@/features/feature-guides/data/feature-guide-routes';
import { releaseHighlightPaths } from '@/features/updates/data/release-highlight-paths';
import type { Locale } from '@/i18n/config';

import { INVITE_LINK_PATTERN, LOCALIZED_INVITE_CODE_PATTERN } from './invite-link';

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

// 초대 링크 /i/{코드}와 그 실제 경로 /{locale}/invite/{코드}는 코드를 버리고 /invite 한 경로로만 집계한다.
export function getPublicPath(pathname: string): PublicPath | null {
  if (INVITE_LINK_PATTERN.test(pathname) || LOCALIZED_INVITE_CODE_PATTERN.test(pathname))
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
