import { getGuideScreen } from '@/features/feature-guides/data/guide-screens';
import { latestRelease } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { getReleaseScreen } from '@/features/updates/data/release-screens';
import { ReleaseHighlightPolicy } from '@/features/updates/domains/release-highlight.model';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { ogImageContentType, ogImageSize, renderOgImage } from '@/lib/og-image';

export const alt = '아이두 패치노트 | Aido patch notes';
export const size = ogImageSize;
export const contentType = ogImageContentType;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const { patchNotes } = getMessages(locale);
  const highlight = ReleaseHighlightPolicy.findByVersion(releaseHighlights, latestRelease.version);
  const highlightScreen = highlight && ReleaseHighlightPolicy.previewScreens(highlight)[0];
  return renderOgImage({
    locale,
    sky: 'pink',
    title: `${patchNotes.title}\n${latestRelease.version}`,
    description: latestRelease.summary[locale],
    screenSrc: highlightScreen
      ? getReleaseScreen(locale, highlightScreen.key).src
      : getGuideScreen(locale, 'todo-home').src,
  });
}
