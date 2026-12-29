import { describe, expect, it } from 'vitest';

import { brandedTitle } from './seo';

describe('brandedTitle', () => {
  // Given
  it.each([
    ['친구와 할 일 관리', '친구와 할 일 관리 | Aido'],
    ['아이두(Aido) | AI 투두 플래너', '아이두(Aido) | AI 투두 플래너'],
    ['How to use Aido with friends', 'How to use Aido with friends'],
    ['Aido’s calendar', 'Aido’s calendar'],
    ['Aidoer', 'Aidoer | Aido'],
  ])('검색 제목에 브랜드가 한 번만 들어간다 (%s)', (title, expected) => {
    // When
    const result = brandedTitle(title);

    // Then
    expect(result).toBe(expected);
  });
});
