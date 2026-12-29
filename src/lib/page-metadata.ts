import 'server-only';
import type { Metadata, ResolvingMetadata } from 'next';

import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import type { IndexablePath } from '@/lib/public-routes';

import { brandedTitle, languageAlternates, SEARCH_ROBOTS, SITE_NAME, SITE_URL } from './seo';

export function describeCover(parent: Awaited<ResolvingMetadata>, alt: string) {
  const image = parent.openGraph?.images?.[0];
  if (typeof image !== 'object' || !('url' in image))
    throw new Error('Missing opengraph-image for page');
  return { ...image, alt };
}

interface PageSummary {
  locale: Locale;
  title: string;
  description: string;
}

interface PageMetadataInput extends PageSummary {
  path: IndexablePath;
  socialTitle?: string;
  socialDescription?: string;
  socialImage?: ReturnType<typeof describeCover>;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  socialTitle = title,
  socialDescription = description,
  socialImage = {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: getMessages(locale).meta.openGraphTitle,
  },
}: PageMetadataInput): Metadata {
  const canonical = `${SITE_URL}/${locale}${path}`;
  return {
    title: { absolute: brandedTitle(title) },
    description,
    alternates: {
      canonical,
      languages: languageAlternates(path),
      types: { 'application/rss+xml': `${SITE_URL}/${locale}/feed.xml` },
    },
    robots: SEARCH_ROBOTS,
    ...buildSocialMetadata({
      locale,
      url: canonical,
      title: socialTitle,
      description: socialDescription,
      socialImage,
    }),
  };
}

interface SocialMetadataInput extends PageSummary {
  url?: string;
  socialImage: ReturnType<typeof describeCover>;
}

export function buildSocialMetadata({
  locale,
  title,
  description,
  url,
  socialImage,
}: SocialMetadataInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = [socialImage];
  return {
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
      alternateLocale: locale === 'ko' ? 'en_US' : 'ko_KR',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
