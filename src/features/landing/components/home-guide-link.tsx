import { TextLink, type TextLinkProps } from '@/components/navigation/text-link';
import { AnalyticsPolicy } from '@/features/analytics/domains/analytics.model';
import {
  type FeatureGuideSlug,
  featureGuidePath,
} from '@/features/feature-guides/data/feature-guide-routes';

export type HomeGuideLinkProps = Omit<TextLinkProps, 'path'> & {
  slug: FeatureGuideSlug;
};

/** 홈에서 어떤 가이드를 골랐는지 함께 세는 글 링크 */
export function HomeGuideLink({ slug, ...props }: HomeGuideLinkProps) {
  return (
    <TextLink
      path={featureGuidePath(slug)}
      {...AnalyticsPolicy.toAttributes({
        name: 'select_content',
        content_type: 'feature_guide',
        item_id: slug,
        cta_placement: 'home_guides',
      })}
      {...props}
    />
  );
}
