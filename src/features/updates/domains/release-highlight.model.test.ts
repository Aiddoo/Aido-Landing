import { describe, expect, it } from 'vitest';

import { releaseHighlights } from '../data/release-highlights';
import { ReleaseHighlightPolicy } from './release-highlight.model';

describe('업데이트 소개', () => {
  it('목록 양 끝에서는 반대편 글로 건너뛰지 않는다', () => {
    // Given
    const [newest, middle, oldest] = releaseHighlights;
    const highlights = [newest, middle, oldest];

    // When
    const neighbors = highlights.map((highlight) =>
      ReleaseHighlightPolicy.neighbors(highlight, highlights),
    );

    // Then
    expect(neighbors).toEqual([
      { newer: undefined, older: middle },
      { newer: newest, older: oldest },
      { newer: middle, older: undefined },
    ]);
  });

  it('목록에 없는 소개에는 인접 글이 없다', () => {
    // Given
    const [current, ...others] = releaseHighlights;

    // When
    const neighbors = ReleaseHighlightPolicy.neighbors(current, others);

    // Then
    expect(neighbors).toEqual({ newer: undefined, older: undefined });
  });

  it('캡처가 없는 소식은 건너뛰고 두 소식에서 한 장씩만 고른다', () => {
    // Given
    const [highlight] = releaseHighlights;
    const [section] = highlight.sections;
    const first = releaseHighlights[0].plans.screen;
    const second = releaseHighlights[1].plans.screen;
    const third = releaseHighlights[2].plans.screen;
    const sections = [
      { ...section, screens: [] },
      { ...section, screens: [first, third] },
      { ...section, screens: [second] },
      { ...section, screens: [third] },
    ];

    // When
    const screens = ReleaseHighlightPolicy.previewScreens({ ...highlight, sections });

    // Then
    expect(screens).toEqual([first, second]);
  });

  it('실제 출시 정보가 없으면 다른 버전의 날짜를 표시하지 않는다', () => {
    // Given
    const [highlight] = releaseHighlights;

    // When
    const release = ReleaseHighlightPolicy.release(highlight, []);

    // Then
    expect(release).toBeUndefined();
  });
});
