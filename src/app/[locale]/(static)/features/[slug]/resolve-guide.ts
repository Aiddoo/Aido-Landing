import { notFound } from 'next/navigation';

import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { FeatureGuidePolicy } from '@/features/feature-guides/domains/feature-guide.model';
import { resolveLocale } from '@/i18n/resolve-locale';

export function resolveGuide({ locale: localeParam, slug }: { locale: string; slug: string }) {
  const locale = resolveLocale(localeParam);
  const guide = FeatureGuidePolicy.findBySlug(featureGuides, slug);
  if (!guide) notFound();
  return { locale, guide };
}
