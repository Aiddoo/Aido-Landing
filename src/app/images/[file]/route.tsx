import { notFound } from 'next/navigation';

import { getHomeScreen } from '@/components/media/data/home-screens';
import { shareImageFiles, shareImageSize } from '@/features/invite/data/share-images';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { renderOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ file: shareImageFiles[locale] }));
}

export async function GET(_request: Request, { params }: RouteContext<'/images/[file]'>) {
  const { file } = await params;
  const locale = locales.find((item) => shareImageFiles[item] === file);
  if (!locale) notFound();
  const { shareImage } = getMessages(locale).invite;
  return renderOgImage({
    locale,
    title: shareImage.title,
    description: shareImage.description,
    screenSrc: getHomeScreen(locale, 'friend-feed').src,
    size: shareImageSize,
  });
}
