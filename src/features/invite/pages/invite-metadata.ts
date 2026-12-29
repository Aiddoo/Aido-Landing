import type { Metadata } from 'next';

import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { buildSocialMetadata } from '@/lib/page-metadata';
import { brandedTitle } from '@/lib/seo';

import { shareImageFiles, shareImageSize } from '../data/share-images';

export function buildInviteMetadata(locale: Locale): Metadata {
  const { invite } = getMessages(locale);
  const title = brandedTitle(invite.metaTitle);
  const { shareImage } = invite;
  return {
    title: { absolute: title },
    description: invite.metaDescription,
    robots: { index: false, follow: false },
    ...buildSocialMetadata({
      locale,
      title,
      description: invite.metaDescription,
      socialImage: {
        url: `/images/${shareImageFiles[locale]}`,
        ...shareImageSize,
        type: 'image/png',
        alt: `${shareImage.title.replaceAll('\n', ' ')} · ${shareImage.description}`,
      },
    }),
  };
}
