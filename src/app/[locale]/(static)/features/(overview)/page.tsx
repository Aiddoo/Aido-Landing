import type { Metadata, ResolvingMetadata } from 'next';

import { FeaturesHubPage } from '@/features/feature-guides/pages/features-hub-page';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { buildPageMetadata, describeCover } from '@/lib/page-metadata';

type Props = PageProps<'/[locale]/features'>;

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const { featureHub } = getMessages(locale);
  return buildPageMetadata({
    locale,
    title: featureHub.metaTitle,
    description: featureHub.description,
    path: '/features',
    socialImage: describeCover(await parent, `${featureHub.title} · ${featureHub.description}`),
  });
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return <FeaturesHubPage locale={locale} />;
}
