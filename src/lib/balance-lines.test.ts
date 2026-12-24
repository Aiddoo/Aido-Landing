import { describe, expect, it } from 'vitest';

import { balanceLines, measureText } from './balance-lines';

const widths = { hangul: 1, other: 0.5 };

describe('balanceLines', () => {
  it('한 줄에 들어가면 나누지 않는다', () => {
    expect(balanceLines('아이두 기능 소개', 10, widths)).toEqual(['아이두 기능 소개']);
  });

  it('마지막 줄에 낱말 하나만 남기지 않고 고르게 나눈다', () => {
    expect(balanceLines('친구 초대하고 프리미엄 받기', 11, widths)).toEqual([
      '친구 초대하고',
      '프리미엄 받기',
    ]);
  });

  it('하이픈, 쉼표, 줄바꿈 없는 공백에서는 끊지 않는다', () => {
    // When
    const lines = balanceLines('Never miss a to-do, with 7\u00a0days left', 10, widths);

    // Then
    expect(lines.every((line) => measureText(line, widths) <= 10)).toBe(true);
    expect(lines.some((line) => line.includes('to-do,'))).toBe(true);
    expect(lines.some((line) => line.includes('7\u00a0days'))).toBe(true);
  });
});
