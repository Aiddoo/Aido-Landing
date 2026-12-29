import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { featureGuideSlugs } from '../data/feature-guide-routes';
import { featureGuides } from '../data/feature-guides';
import { FeatureGuidePolicy, pairGuideScreens } from './feature-guide.model';

describe('기능 가이드', () => {
  it('메뉴에서 고르는 순서대로 중복 없이 모든 가이드를 묶는다', () => {
    // Given
    const slugs = featureGuides.map(({ slug }) => slug);

    // When
    const groups = FeatureGuidePolicy.groups(featureGuides);

    // Then
    expect(groups.map(({ id }) => id)).toEqual(['plan', 'voice', 'friends', 'daily', 'me']);
    expect(groups.flatMap(({ guides }) => guides.map(({ slug }) => slug))).toEqual(slugs);
    expect(slugs).toEqual(featureGuideSlugs);
    expect(groups.map(({ lead }) => lead.slug)).toEqual([
      'todo-calendar',
      'ai-todo',
      'nudge',
      'weather',
      'customize',
    ]);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('주소에 없는 기능은 다른 가이드로 대신하지 않는다', () => {
    // Given
    const slug = 'missing-guide';

    // When
    const guide = FeatureGuidePolicy.findBySlug(featureGuides, slug);

    // Then
    expect(guide).toBeUndefined();
  });

  it('말로 할 일 만들기 다음에는 녹음, 반복, 달력 순으로 안내한다', () => {
    // Given
    const guide = FeatureGuidePolicy.requireBySlug(featureGuides, 'ai-todo');

    // When
    const related = FeatureGuidePolicy.related(guide, featureGuides);

    // Then
    expect(related.map(({ slug }) => slug)).toEqual([
      'voice-notes',
      'recurring-todo',
      'todo-calendar',
    ]);
  });

  it('AI 리포트에만 프리미엄 전용 표시를 붙인다', () => {
    // Given
    const guides = featureGuides;

    // When
    const premium = guides.filter(FeatureGuidePolicy.isPremiumOnly);

    // Then
    expect(premium.map(({ slug }) => slug)).toEqual(['ai-report']);
  });

  it.each(featureGuides)('$slug의 관련 기능은 자신을 제외하고 세 가지다', (guide) => {
    // Given
    const current = guide.slug;

    // When
    const related = FeatureGuidePolicy.related(guide, featureGuides).map(({ slug }) => slug);

    // Then
    expect(related).not.toContain(current);
    expect(new Set(related).size).toBe(3);
    expect(guide.path).toBe(`/features/${current}`);
  });

  it.each(locales)('%s 가이드의 모든 캡처에는 대응하는 설명이 있다', (locale) => {
    // Given
    const { guides } = getMessages(locale).featureGuides;

    for (const guide of featureGuides) {
      // When
      const { hero, examples, wide } = FeatureGuidePolicy.screens(guide, guides[guide.slug]);

      // Then
      expect(hero.alt, guide.slug).toBeTruthy();
      expect([hero, ...examples].map(({ screen }) => screen)).toEqual(guide.screens);
      expect(wide.map(({ screen }) => screen)).toEqual(
        'wideScreens' in guide ? guide.wideScreens : [],
      );
    }
  });

  it('첫 화면은 표지로 쓰고 나머지 캡처에는 순서대로 설명을 붙인다', () => {
    // Given
    const guide = FeatureGuidePolicy.requireBySlug(featureGuides, 'todo-calendar');
    const copy = getMessages('ko').featureGuides.guides['todo-calendar'];

    // When
    const { hero, examples, wide } = pairGuideScreens(guide, copy);

    // Then
    expect(hero).toEqual({ screen: guide.screens[0], ...copy.screens[0] });
    expect(examples[0]).toEqual({ screen: guide.screens[1], ...copy.screens[1] });
    expect(wide[1]).toMatchObject({ screen: 'todo-duo', ...copy.wideScreens?.[1] });
  });

  it.each(['screens', 'wideScreens'] as const)(
    '%s 설명이 부족하면 잘못된 조합을 발행하지 않는다',
    (slot) => {
      // Given
      const guide = FeatureGuidePolicy.requireBySlug(featureGuides, 'todo-calendar');
      const copy = getMessages('ko').featureGuides.guides['todo-calendar'];

      // When
      const pair = () =>
        pairGuideScreens(
          guide,
          slot === 'screens'
            ? { ...copy, screens: [copy.screens[0]] }
            : { ...copy, wideScreens: [] },
        );

      // Then
      expect(pair).toThrow('todo-calendar');
    },
  );
});
