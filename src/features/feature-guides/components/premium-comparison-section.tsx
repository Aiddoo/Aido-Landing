import { Section } from '@/components/layout/section';
import { ComparisonTable } from '@/components/marketing/comparison-table';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { PlanComparisonPolicy, type PlanTableView } from '../domains/plan-comparison.model';

export function PremiumComparisonSection({ locale }: { locale: Locale }) {
  const { comparison } = getMessages(locale).featureGuides.guides.premium;
  return (
    <Section title={comparison.title}>
      <PlanComparisonTable locale={locale} view="full" />
    </Section>
  );
}

export function PlanComparisonTable({ locale, view }: { locale: Locale; view: PlanTableView }) {
  const labels = getMessages(locale).featureGuides;
  const { comparison } = labels.guides.premium;
  return (
    <ComparisonTable
      locale={locale}
      caption={comparison.caption}
      labelHeader={comparison.featureLabel}
      columns={[labels.freeLabel, labels.premiumLabel]}
      highlightedColumn={1}
      groups={[PlanComparisonPolicy.tableRows(comparison, view)]}
    />
  );
}
