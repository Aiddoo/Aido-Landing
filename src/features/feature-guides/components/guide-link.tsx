import Link from 'next/link';
import type { ComponentProps } from 'react';

import { AnalyticsPolicy, type GuidePlacement } from '@/features/analytics/domains/analytics.model';
import type { Locale } from '@/i18n/config';
import { localizedPath } from '@/lib/public-routes';

import type { FeatureGuide } from '../data/feature-guides';

export type GuideLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'locale'> & {
  locale: Locale;
  guide: FeatureGuide;
  placement: GuidePlacement;
};

/** 어느 목록에서 어떤 가이드를 골랐는지 함께 세는 링크 */
export function GuideLink({ locale, guide, placement, ...props }: GuideLinkProps) {
  return (
    <Link
      href={localizedPath(locale, guide.path)}
      {...AnalyticsPolicy.toAttributes({
        name: 'select_content',
        content_type: 'feature_guide',
        item_id: guide.slug,
        cta_placement: placement,
      })}
      {...props}
    />
  );
}
