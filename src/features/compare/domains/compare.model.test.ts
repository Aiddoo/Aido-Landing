import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { type Comparison, ComparePolicy } from './compare.model';

describe('앱 비교표', () => {
  it('데이터의 키 순서와 무관하게 앱 이름과 기능 값을 같은 열에 배치한다', () => {
    // Given
    const comparison: Comparison = {
      apps: { todoist: 'D', ticktick: 'C', aido: 'A', todomate: 'B' },
      rowGroups: [[{ feature: '알림', ticktick: '3', todoist: '4', todomate: '2', aido: '1' }], []],
    };

    // When
    const table = ComparePolicy.table(comparison);

    // Then
    expect(table.columns).toEqual(['A', 'B', 'C', 'D']);
    expect(table.groups).toEqual([[{ label: '알림', values: ['1', '2', '3', '4'] }], []]);
  });

  it.each(locales)('%s에서 아이두 열을 강조하고 항목 묶음을 유지한다', (locale) => {
    // Given
    const { compare } = getMessages(locale);

    // When
    const { columns, highlightedColumn, groups } = ComparePolicy.table(compare);

    // Then
    expect(columns[highlightedColumn]).toBe(compare.apps.aido);
    expect(groups.map((group) => group.length)).toEqual(
      compare.rowGroups.map((group) => group.length),
    );
    expect(groups.flat().every((row) => row.values.length === columns.length)).toBe(true);
  });
});
