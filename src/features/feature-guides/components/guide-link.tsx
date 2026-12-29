import Link from 'next/link';
import type { ComponentProps } from 'react';

import { Badge } from '@/components/ui/badge';
import { AnalyticsPolicy, type GuidePlacement } from '@/features/analytics/domains/analytics.model';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';

import { type FeatureGuide, FeatureGuidePolicy } from '../domains/feature-guide.model';
import { GuideIcon } from './guide-icon';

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

type GuideSummaryLinkProps = Pick<GuideLinkProps, 'locale' | 'guide' | 'placement'>;

export function GuideSummaryLink({ locale, guide, placement }: GuideSummaryLinkProps) {
  const { featureHub, featureGuides } = getMessages(locale);
  const content = featureGuides.guides[guide.slug];

  return (
    <GuideLink
      locale={locale}
      guide={guide}
      placement={placement}
      className="group flex min-h-19 items-start gap-3.5 py-2.5"
    >
      <GuideIcon slug={guide.slug} className="mt-0.5 size-5.5 shrink-0" />
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2 text-body-lg leading-snug font-bold underline-offset-4 group-hover:underline">
          {content.label}
          {FeatureGuidePolicy.showsPremiumBadge(guide) && (
            <Badge className="bg-foreground text-background">{featureHub.premiumBadge}</Badge>
          )}
        </span>
        <span className="mt-0.5 block text-caption">{content.cardDescription}</span>
      </span>
    </GuideLink>
  );
}
