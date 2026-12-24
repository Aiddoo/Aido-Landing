import { getHomeScreen } from '@/components/media/data/home-screens';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { ogImageContentType, ogImageSize, renderOgImage } from '@/lib/og-image';

// 이미지 Route Handler는 레이아웃의 generateStaticParams를 물려받지 않아 언어를 직접 정한다.
export const alt = '아이두: 혼자 하면 미루고, 같이 하면 끝내요 | Aido: finish it with friends';
export const size = ogImageSize;
export const contentType = ogImageContentType;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const { meta, home } = getMessages(locale);
  return renderOgImage({
    locale,
    title: `${home.hero.titleLead}\n${home.hero.titleTail}`,
    description: meta.openGraphDescription,
    screenSrc: getHomeScreen(locale, 'today').src,
  });
}
