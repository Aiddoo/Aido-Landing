import { SplitSection } from '@/components/layout/section';
import { PlanComparisonTable } from '@/features/feature-guides/components/premium-comparison-section';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { HomeGuideLink } from './home-guide-link';

export function PremiumSection({ locale }: { locale: Locale }) {
  const { home } = getMessages(locale);
  return (
    <SplitSection
      title={home.premium.title}
      description={home.premium.description}
      aside={
        <HomeGuideLink locale={locale} slug="premium">
          {home.premium.guideLink}
        </HomeGuideLink>
      }
    >
      <PlanComparisonTable locale={locale} view="preview" />
    </SplitSection>
  );
}
