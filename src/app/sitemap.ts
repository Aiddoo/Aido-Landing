import type { MetadataRoute } from 'next';

import { SERVICE_CONTENT_UPDATED_AT } from '@/components/media/data/app-screenshots';
import { COMPARE_UPDATED_AT } from '@/features/compare/data/compare';
import { featureGuides, featuresHubUpdatedAt } from '@/features/feature-guides/data/feature-guides';
import { legalDocuments } from '@/features/legal/data/legal-documents';
import { patchNotesUpdatedAt, releaseNotes } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { UpdatePolicy } from '@/features/updates/domains/update.model';
import { locales } from '@/i18n/config';
import { localizedPath, type PublicPath } from '@/lib/public-routes';
import { HOME_CONTENT_UPDATED_AT, languageAlternates, SITE_URL } from '@/lib/seo';

/** 실제로 내용을 바꾼 날만 적는다. 초대 화면은 색인하지 않아 넣지 않는다. */
const pages: { path: PublicPath; updatedAt: string }[] = [
  {
    path: '',
    updatedAt: UpdatePolicy.lastChangedOn([HOME_CONTENT_UPDATED_AT, releaseNotes[0].date]),
  },
  {
    path: '/features',
    updatedAt: UpdatePolicy.lastChangedOn([featuresHubUpdatedAt, SERVICE_CONTENT_UPDATED_AT]),
  },
  ...featureGuides,
  { path: '/compare', updatedAt: COMPARE_UPDATED_AT },
  { path: '/patch-notes', updatedAt: patchNotesUpdatedAt },
  ...releaseHighlights,
  ...Object.values(legalDocuments),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, updatedAt }) =>
    locales.map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, path)}`,
      lastModified: updatedAt,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
