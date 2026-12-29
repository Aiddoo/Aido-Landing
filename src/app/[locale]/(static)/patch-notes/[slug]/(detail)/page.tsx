import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';

import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { ReleaseHighlightPolicy } from '@/features/updates/domains/release-highlight.model';
import { ReleaseHighlightsPage } from '@/features/updates/pages/release-highlights-page';
import { buildPageMetadata, describeCover } from '@/lib/page-metadata';
import { brandNames } from '@/lib/seo';

import { resolveRelease } from '../resolve-release';

type Props = PageProps<'/[locale]/patch-notes/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return releaseHighlights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale, highlight } = resolveRelease(await params);
  const [cover] = ReleaseHighlightPolicy.previewScreens(highlight);
  if (!cover) notFound();
  const version = `${brandNames[locale]} ${highlight.version}`;
  return buildPageMetadata({
    locale,
    path: highlight.path,
    title: highlight.metaTitle[locale],
    description: highlight.description[locale],
    socialImage: describeCover(
      await parent,
      `${version} · ${highlight.title[locale]} · ${cover.alt[locale]}`,
    ),
  });
}

export default async function Page({ params }: Props) {
  const { locale, highlight, release } = resolveRelease(await params);
  return <ReleaseHighlightsPage locale={locale} highlight={highlight} release={release} />;
}
