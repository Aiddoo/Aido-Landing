import { groupTones } from '@/features/feature-guides/components/group-tones';
import { featureGuideSlugs } from '@/features/feature-guides/data/feature-guide-routes';
import { getGuideScreen } from '@/features/feature-guides/data/guide-screens';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { ogImageContentType, ogImageSize, renderOgImage } from '@/lib/og-image';

import { resolveGuide } from './resolve-guide';

export const alt = '아이두 기능 가이드 | Aido feature guide';
export const size = ogImageSize;
export const contentType = ogImageContentType;

export function generateStaticParams() {
  return locales.flatMap((locale) => featureGuideSlugs.map((slug) => ({ locale, slug })));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, guide } = resolveGuide(await params);
  const content = getMessages(locale).featureGuides.guides[guide.slug];
  return renderOgImage({
    locale,
    sky: groupTones[guide.group],
    title: content.title,
    description: content.cardDescription,
    screenSrc: getGuideScreen(locale, guide.screens[0]).src,
  });
}
