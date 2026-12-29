import { describe, expect, it } from 'vitest';

import { type ReleaseNote, type ServiceUpdate, UpdatePolicy } from './update.model';

function createRelease(version: string, date: string): ReleaseNote {
  return {
    version,
    date,
    summary: { ko: '달력이 달라졌어요', en: 'New calendar' },
    categories: [],
    storeNotes: { ko: ['주간 보기', '월간 보기'], en: ['Week', 'Month'] },
  };
}

function createService(id: string, date: string): ServiceUpdate {
  return { id, date, summary: { ko: '동기화 개선', en: 'Faster sync' }, categories: [] };
}

describe('업데이트 목록', () => {
  it('같은 날이면 앱 출시를 먼저 두고 입력 순서를 바꾸지 않는다', () => {
    // Given
    const old = createRelease('1.0.0', '2026-05-01');
    const recent = createRelease('2.0.0', '2026-06-01');
    const releases = [old, recent];
    const services = [createService('sync', recent.date)];

    // When
    const updates = UpdatePolicy.toTimeline(releases, services);

    // Then
    expect(updates.map(({ id }) => id)).toEqual(['release-2-0-0', 'sync', 'release-1-0-0']);
    expect(releases).toEqual([old, recent]);
    expect(recent).not.toHaveProperty('kind');
  });

  it('더 최근에 서비스가 바뀌어도 최신 배지와 스토어 문안은 마지막 앱 출시에만 붙는다', () => {
    // Given
    const latest = createRelease('2.0.0', '2026-06-01');
    const updates = UpdatePolicy.toTimeline(
      [latest, createRelease('1.0.0', '2026-05-01')],
      [createService('sync', '2026-06-02')],
    );

    // When
    const selected = updates.filter((update) => UpdatePolicy.isLatestRelease(update, latest));

    // Then
    expect(selected.map(({ id }) => id)).toEqual(['release-2-0-0']);
    expect(UpdatePolicy.formatStoreNotes(latest, 'ko')).toBe(
      '달력이 달라졌어요\n\n- 주간 보기\n- 월간 보기',
    );
  });

  it.each([0, 1, 4, 5, 7])(
    '%i개 항목 중 앞 네 개까지만 펼치고 매 항목을 정확히 한 번 싣는다',
    (count) => {
      // Given
      const timeline = UpdatePolicy.toTimeline(
        [],
        Array.from({ length: count }, (_, i) => createService(`change-${i}`, '2026-06-01')),
      );

      // When
      const { recent, months } = UpdatePolicy.archive(timeline);

      // Then
      expect(recent).toHaveLength(Math.min(count, 4));
      expect([...recent, ...months.flatMap(({ updates }) => updates)]).toEqual(timeline);
      expect(months).toHaveLength(count > 4 ? 1 : 0);
    },
  );

  it('최근 목록과 같은 달에 속하는 지난 기록도 연도별로 구분한다', () => {
    // Given
    const dates = [
      '2025-01-31',
      '2026-01-01',
      '2026-01-02',
      '2026-01-03',
      '2026-01-04',
      '2026-01-05',
      '2025-12-31',
    ];
    const timeline = UpdatePolicy.toTimeline(
      [],
      dates.map((date) => createService(date, date)),
    );

    // When
    const archive = UpdatePolicy.archive(timeline);

    // Then
    expect(archive.months.map(({ month }) => month)).toEqual(['2026-01', '2025-12', '2025-01']);
    expect(archive.publishedOn).toBe('2025-01-31');
  });

  it('별도 제목이 없으면 요약을 한 번만 보여 준다', () => {
    // Given
    const release = createRelease('1.0.0', '2026-01-01');

    // When
    const headline = UpdatePolicy.headline(release, 'en');

    // Then
    expect(headline).toEqual({ title: 'New calendar', description: null });
  });

  it('검색 설명에 버전과 요약을 치환 문법 없이 그대로 싣는다', () => {
    // Given
    const release = createRelease('1.0.0', '2026-01-01');
    release.summary.en = 'New $& controls';

    // When
    const description = UpdatePolicy.metaDescription(release, 'en', 'Aido {version} · {summary}');

    // Then
    expect(description).toBe('Aido 1.0.0 · New $& controls');
  });
});
