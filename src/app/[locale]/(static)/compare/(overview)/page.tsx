import type { Metadata, ResolvingMetadata } from 'next';

import { ComparePage } from '@/features/compare/pages/compare-page';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { buildPageMetadata, describeCover } from '@/lib/page-metadata';

type Props = PageProps<'/[locale]/compare'>;

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const { compare } = getMessages(locale);
  return buildPageMetadata({
    locale,
    title: compare.metaTitle,
    description: compare.description,
    path: '/compare',
    socialImage: describeCover(await parent, `${compare.title} · ${compare.description}`),
  });
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return <ComparePage locale={locale} />;
}
