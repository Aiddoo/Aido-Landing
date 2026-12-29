import { notFound } from 'next/navigation';

import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { getReleaseScreen } from '@/features/updates/data/release-screens';
import { ReleaseHighlightPolicy } from '@/features/updates/domains/release-highlight.model';
import { locales } from '@/i18n/config';
import { ogImageContentType, ogImageSize, renderOgImage } from '@/lib/og-image';

import { resolveRelease } from './resolve-release';

export const alt = '아이두 업데이트 소개 | What is new in Aido';
export const size = ogImageSize;
export const contentType = ogImageContentType;

export function generateStaticParams() {
  return locales.flatMap((locale) => releaseHighlights.map(({ slug }) => ({ locale, slug })));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, highlight, release } = resolveRelease(await params);
  const [cover] = ReleaseHighlightPolicy.previewScreens(highlight);
  if (!cover) notFound();
  return renderOgImage({
    locale,
    sky: 'pink',
    title: highlight.title[locale],
    description: release.summary[locale],
    screenSrc: getReleaseScreen(locale, cover.key).src,
  });
}
