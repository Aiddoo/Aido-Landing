import { Section } from '@/components/layout/section';
import { ComparisonTable } from '@/components/marketing/comparison-table';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export function PremiumComparisonSection({ locale }: { locale: Locale }) {
  const labels = getMessages(locale).featureGuides;
  const { comparison } = labels.guides.premium;
  return (
    <Section title={comparison.title}>
      <ComparisonTable
        locale={locale}
        caption={comparison.caption}
        labelHeader={comparison.featureLabel}
        columns={[labels.freeLabel, labels.premiumLabel]}
        highlightedColumn={1}
        groups={[
          comparison.rows.map((row) => ({ label: row.feature, values: [row.free, row.premium] })),
        ]}
      />
    </Section>
  );
}
