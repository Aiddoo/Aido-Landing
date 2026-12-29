import type { Metadata, ResolvingMetadata } from 'next';

import { featureGuideSlugs } from '@/features/feature-guides/data/feature-guide-routes';
import { FeatureGuidePolicy } from '@/features/feature-guides/domains/feature-guide.model';
import { FeatureGuidePage } from '@/features/feature-guides/pages/feature-guide-page';
import { getMessages } from '@/i18n/messages';
import { buildPageMetadata, describeCover } from '@/lib/page-metadata';

import { resolveGuide } from '../resolve-guide';

type Props = PageProps<'/[locale]/features/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return featureGuideSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale, guide } = resolveGuide(await params);
  const content = getMessages(locale).featureGuides.guides[guide.slug];
  const { hero } = FeatureGuidePolicy.screens(guide, content);
  return buildPageMetadata({
    locale,
    path: guide.path,
    title: content.title,
    description: content.summary,
    socialImage: describeCover(await parent, `${content.title} · ${hero.alt}`),
  });
}

export default async function Page({ params }: Props) {
  const { locale, guide } = resolveGuide(await params);
  return <FeatureGuidePage locale={locale} guide={guide} />;
}
