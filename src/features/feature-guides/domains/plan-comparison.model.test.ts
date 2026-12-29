import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { type PlanComparison, PlanComparisonPolicy } from './plan-comparison.model';

function createComparison(count: number): PlanComparison {
  return {
    rows: Array.from({ length: count }, (_, index) => ({
      feature: `기능 ${index + 1}`,
      free: '하루 1회',
      premium: '무제한',
    })),
  };
}

describe('현재 요금제 안내', () => {
  it.each([0, 5, 6, 7])('%i행이면 홈에는 처음 여섯 행까지, 가이드에는 전부 표시한다', (count) => {
    // Given
    const comparison = createComparison(count);

    // When
    const preview = PlanComparisonPolicy.tableRows(comparison, 'preview');
    const full = PlanComparisonPolicy.tableRows(comparison, 'full');

    // Then
    expect(full).toHaveLength(count);
    expect(preview).toEqual(full.slice(0, 6));
  });

  it('왼쪽부터 기능 이름, 무료 한도, 프리미엄 한도 순으로 표시한다', () => {
    // Given
    const comparison = createComparison(1);

    // When
    const rows = PlanComparisonPolicy.tableRows(comparison, 'full');

    // Then
    expect(rows).toEqual([{ label: '기능 1', values: ['하루 1회', '무제한'] }]);
  });

  it.each(locales)('%s 한도 요약은 전체 표의 같은 열을 원문 순서대로 읽는다', (locale) => {
    // Given
    const { comparison } = getMessages(locale).featureGuides.guides.premium;

    // When
    const free = PlanComparisonPolicy.limits(comparison, 'free');
    const premium = PlanComparisonPolicy.limits(comparison, 'premium');

    // Then
    expect(free).toEqual(comparison.rows.map(({ feature, free }) => `${feature} ${free}`));
    expect(premium).toEqual(comparison.rows.map(({ feature, premium }) => `${feature} ${premium}`));
  });
});
