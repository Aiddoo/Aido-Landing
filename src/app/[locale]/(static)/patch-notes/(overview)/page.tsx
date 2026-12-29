import type { Metadata, ResolvingMetadata } from 'next';

import { latestRelease } from '@/features/updates/data/patch-notes';
import { UpdatePolicy } from '@/features/updates/domains/update.model';
import { PatchNotesPage } from '@/features/updates/pages/patch-notes-page';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { buildPageMetadata, describeCover } from '@/lib/page-metadata';

type Props = PageProps<'/[locale]/patch-notes'>;

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const { patchNotes } = getMessages(locale);
  return buildPageMetadata({
    locale,
    title: patchNotes.metaTitle,
    description: UpdatePolicy.metaDescription(latestRelease, locale, patchNotes.metaDescription),
    path: '/patch-notes',
    socialImage: describeCover(
      await parent,
      `${patchNotes.title} ${latestRelease.version} · ${latestRelease.summary[locale]}`,
    ),
  });
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return <PatchNotesPage locale={locale} />;
}
