import { notFound } from 'next/navigation';

import { releaseNotes } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { ReleaseHighlightPolicy } from '@/features/updates/domains/release-highlight.model';
import { resolveLocale } from '@/i18n/resolve-locale';

export function resolveRelease({ locale: localeParam, slug }: { locale: string; slug: string }) {
  const locale = resolveLocale(localeParam);
  const highlight = ReleaseHighlightPolicy.findBySlug(releaseHighlights, slug);
  if (!highlight) notFound();
  const release = ReleaseHighlightPolicy.release(highlight, releaseNotes);
  if (!release) throw new Error(`Missing release for highlight: ${highlight.version}`);
  return { locale, highlight, release };
}
