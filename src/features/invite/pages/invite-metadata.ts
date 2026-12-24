import type { Metadata } from 'next';

import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { buildSocialMetadata, SITE_NAME } from '@/lib/seo';

import { shareImageFiles, shareImageSize } from '../data/share-images';

/** 코드가 담긴 주소는 색인하지 않고 정규 주소도 없다. 링크 미리보기는 초대한 친구를 드러내지 않는다. */
export function buildInviteMetadata(locale: Locale): Metadata {
  const { invite } = getMessages(locale);
  const title = `${invite.metaTitle} | ${SITE_NAME}`;
  const { openGraph, twitter } = buildSocialMetadata({
    locale,
    title,
    description: invite.metaDescription,
    path: '/invite',
  });
  const images = [
    { url: `/images/${shareImageFiles[locale]}`, ...shareImageSize, type: 'image/png', alt: title },
  ];
  return {
    title: { absolute: title },
    description: invite.metaDescription,
    // 레이아웃의 홈 canonical과 hreflang을 물려받지 않는다.
    alternates: {},
    robots: { index: false, follow: false },
    openGraph: { ...openGraph, url: undefined, images },
    twitter: { ...twitter, images },
  };
}
