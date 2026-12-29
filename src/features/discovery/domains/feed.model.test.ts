import { describe, expect, it } from 'vitest';

import { type FeedItem, FeedPolicy } from './feed.model';

function createItem(id: string, date = '2026-01-01'): FeedItem {
  return { title: id, description: id, link: `https://aido.kr/ko/${id}`, date };
}

describe('FeedPolicy.select', () => {
  it('업데이트 기록이 늘어도 가이드와 버전 소개를 유지하고 남는 자리에 최신 기록부터 담는다', () => {
    // Given
    const guide = createItem('guide');
    const highlight = createItem('highlight');
    const updates = Array.from({ length: 60 }, (_, index) =>
      createItem(
        `note-${index}`,
        new Date(Date.UTC(2026, 1, index + 1)).toISOString().slice(0, 10),
      ),
    );

    // When
    const feed = FeedPolicy.select({
      updatedAt: '2026-01-01',
      guides: [guide],
      highlights: [highlight],
      updates,
    });

    // Then
    expect(feed.items).toEqual([...updates.slice(-38).toReversed(), highlight, guide]);
    expect(feed.updatedAt).toBe('2026-04-01');
  });

  it('같은 날에는 버전 소개, 업데이트 기록, 가이드 순으로 나열한다', () => {
    // Given
    const guide = createItem('guide');
    const highlight = createItem('highlight');
    const update = createItem('note');

    // When
    const feed = FeedPolicy.select({
      updatedAt: '2026-01-01',
      guides: [guide],
      highlights: [highlight],
      updates: [update],
    });

    // Then
    expect(feed.items).toEqual([highlight, update, guide]);
  });

  it('가이드만으로 목표 개수를 넘으면 가이드 전체를 싣고 업데이트 기록을 생략한다', () => {
    // Given
    const guides = Array.from({ length: 41 }, (_, index) => createItem(`guide-${index}`));

    // When
    const feed = FeedPolicy.select({
      updatedAt: '2026-01-01',
      guides,
      highlights: [],
      updates: [createItem('one'), createItem('two')],
    });

    // Then
    expect(feed.items).toEqual(guides);
  });

  it('기록보다 최근에 고친 가이드가 있으면 피드 수정일에 반영한다', () => {
    // Given
    const guide = createItem('guide', '2026-05-24');

    // When
    const feed = FeedPolicy.select({
      updatedAt: '2026-05-22',
      guides: [guide],
      highlights: [],
      updates: [createItem('note')],
    });

    // Then
    expect(feed.updatedAt).toBe('2026-05-24');
    expect(feed.items[0]).toEqual(guide);
  });

  it('항목이 비어 있어도 채널 소개를 고친 날짜를 유지한다', () => {
    // Given
    const updatedAt = '2026-05-22';

    // When
    const feed = FeedPolicy.select({ updatedAt, guides: [], highlights: [], updates: [] });

    // Then
    expect(feed).toEqual({ updatedAt, items: [] });
  });
});
