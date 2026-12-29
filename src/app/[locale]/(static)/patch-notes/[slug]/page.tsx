import type { Metadata } from 'next';

import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { ReleaseHighlightsPage } from '@/features/updates/pages/release-highlights-page';
import { buildPageMetadata } from '@/lib/seo';

import { resolveRelease } from './resolve-release';

type Props = PageProps<'/[locale]/patch-notes/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return releaseHighlights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, highlight } = resolveRelease(await params);
  return buildPageMetadata({
    locale,
    path: highlight.path,
    title: highlight.metaTitle[locale],
    description: highlight.description[locale],
    ownImage: true,
  });
}

export default async function Page({ params }: Props) {
  const { locale, highlight, release } = resolveRelease(await params);
  return <ReleaseHighlightsPage locale={locale} highlight={highlight} release={release} />;
}
