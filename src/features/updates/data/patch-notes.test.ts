import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';

import { UpdatePolicy } from '../domains/update.model';
import {
  PATCH_NOTES_EDITED_AT,
  patchNotesUpdatedAt,
  releaseNotes,
  reviewSubmissions,
  serviceUpdates,
  updateNotes,
} from './patch-notes';
import { releaseHighlightPaths } from './release-highlight-paths';
import { releaseHighlights } from './release-highlights';

/** Google Play의 언어별 한도. App Store(4,000자)보다 짧아 두 스토어에 같이 쓴다. */
const MAX_STORE_NOTES_LENGTH = 500;

const versions = releaseNotes.map(({ version }) => version);

function isRealDate(date: string) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}

describe('업데이트 기록', () => {
  it('버전과 주소가 겹치지 않는다', () => {
    const ids = updateNotes.map(({ id }) => id);
    expect(new Set(versions).size).toBe(versions.length);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(releaseNotes.length + serviceUpdates.length);
  });

  it('실제 날짜를 최신순으로 적는다', () => {
    // Given
    const dates = releaseNotes.map(({ date }) => date);

    // Then
    const all = [...updateNotes.map(({ date }) => date), PATCH_NOTES_EDITED_AT];
    expect(all.filter((date) => !isRealDate(date))).toEqual([]);
    expect(dates).toEqual(dates.toSorted().toReversed());
    expect(all.every((date) => date <= patchNotesUpdatedAt)).toBe(true);
  });

  it('출시 전 심사 기록은 출시한 버전과 겹치지 않는다', () => {
    expect(reviewSubmissions.filter(({ version }) => versions.includes(version))).toEqual([]);
  });

  it.each(updateNotes)('$id 문구가 한영 모두 있고 앞뒤 공백이 없다', (update) => {
    const types = update.categories.map(({ type }) => type);
    expect(new Set(types).size).toBe(types.length);
    for (const locale of locales) {
      const texts = [
        update.summary[locale],
        ...update.categories.flatMap(({ items }) => items.map((item) => item[locale])),
      ];
      expect(texts.filter((text) => text === '' || text !== text.trim())).toEqual([]);
    }
  });

  it.each(releaseNotes)(
    '$version 스토어 문안은 줄마다 한 항목이고 500자를 넘지 않는다',
    (release) => {
      for (const locale of locales) {
        expect(release.storeNotes[locale].length).toBeGreaterThan(0);
        expect(release.storeNotes[locale].filter((line) => /[\r\n]/.test(line))).toEqual([]);
        expect(UpdatePolicy.formatStoreNotes(release, locale).length).toBeLessThanOrEqual(
          MAX_STORE_NOTES_LENGTH,
        );
      }
    },
  );

  it('자세한 소개는 출시한 버전에만 있다', () => {
    expect(releaseHighlights.filter(({ version }) => !versions.includes(version))).toEqual([]);
  });

  it('소개 페이지의 주소 목록과 본문이 같다', () => {
    expect(releaseHighlights.map(({ slug }) => `/patch-notes/${slug}`)).toEqual(
      releaseHighlightPaths,
    );
    expect(releaseHighlights.map(({ path }) => path)).toEqual(releaseHighlightPaths);
  });
});
