import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { localizedPath, publicPaths } from '@/lib/public-routes';

import { analyticsConfigSchema, analyticsEventSchema, AnalyticsPolicy } from './analytics.model';

describe('analyticsEventSchema', () => {
  // Given
  it.each([
    { name: 'download_click', store: 'app_store', cta_placement: 'invite' },
    {
      name: 'select_content',
      content_type: 'feature_guide',
      item_id: 'ai-todo',
      cta_placement: 'related_guides',
    },
    { name: 'language_switch', target_locale: 'en' },
    { name: 'invite_code_copy', copy_result: 'manual' },
  ])('약속한 이벤트 $name을 받는다', (event) => {
    // When
    const result = analyticsEventSchema.safeParse(event);

    // Then
    expect(result.success).toBe(true);
  });

  // Given
  it.each([
    { name: 'download_click', store: 'app_store', placement: 'hero' },
    {
      name: 'select_content',
      content_type: 'feature_guide',
      item_id: 'private-id',
      cta_placement: 'home_guides',
    },
    { name: 'language_switch', target_locale: 'ko', email: 'private' },
    { name: 'invite_code_copy', copy_result: 'copied', code: 'BCD234' },
    { name: 'feature_guide_click', slug: 'ai-todo' },
  ])('모르는 이름과 추가 파라미터는 거부한다 (%#)', (event) => {
    // When
    const result = analyticsEventSchema.safeParse(event);

    // Then
    expect(result.success).toBe(false);
  });
});

describe('analyticsConfigSchema', () => {
  it('공개 GA4 측정 ID 형식이 아니면 거부한다', () => {
    // Given
    const config = { providers: [{ id: 'ga4', measurementId: 'secret' }] };

    // When
    const result = analyticsConfigSchema.safeParse(config);

    // Then
    expect(result.success).toBe(false);
  });
});

describe('AnalyticsPolicy.parseAttributes', () => {
  it('toAttributes로 실은 이벤트를 그대로 되돌린다', () => {
    // Given
    const event = {
      name: 'download_click',
      store: 'google_play',
      cta_placement: 'download',
    } as const;

    // When
    const attributes = AnalyticsPolicy.toAttributes(event);
    const restored = AnalyticsPolicy.parseAttributes(attributes['data-analytics']);

    // Then
    expect(restored).toEqual(event);
  });

  // Given
  it.each([
    '{bad json',
    undefined,
    '{"name":"invite_code_copy","copy_result":"manual","code":"BCD234"}',
  ])('읽을 수 없는 속성은 버린다 (%#)', (attribute) => {
    // When
    const event = AnalyticsPolicy.parseAttributes(attribute);

    // Then
    expect(event).toBeNull();
  });
});

describe('AnalyticsPolicy.toPage', () => {
  it.each(locales)(
    '등록된 %s 페이지에서 임의 쿼리와 해시를 지우고 정규 경로를 보낸다',
    (locale) => {
      // Given
      const paths = publicPaths.map((path) => localizedPath(locale, path));

      for (const path of paths) {
        const url = `https://aido.kr${path}?email=private%40example.com&token=secret#private`;

        // When
        const page = AnalyticsPolicy.toPage(url, locale);

        // Then
        expect(page, path).toMatchObject({
          path,
          location: `https://aido.kr${path}`,
          locale,
        });
      }
    },
  );

  it('주소의 언어를 먼저 쓰고, 없으면 화면 언어로 집계한다', () => {
    // Given
    const englishFeatures = '/en/features';
    const root = '/';

    // When
    const explicit = AnalyticsPolicy.toPage(englishFeatures, 'ko');
    const fallback = AnalyticsPolicy.toPage(root, 'en');

    // Then
    expect(explicit).toMatchObject({ path: '/en/features', type: 'features' });
    expect(fallback?.path).toBe('/en');
  });

  it('버전별 소개도 패치노트로 집계한다', () => {
    // Given
    const path = '/ko/patch-notes/1-19-0';

    // When
    const page = AnalyticsPolicy.toPage(path, 'ko');

    // Then
    expect(page?.type).toBe('patch_notes');
  });

  it('형식이 맞는 캠페인 값만 남긴다', () => {
    // Given
    const url =
      '/?utm_source=instagram&utm_campaign=hello%20world&utm_term=private%40example.com&analytics_debug=1';

    // When
    const page = AnalyticsPolicy.toPage(url, 'ko');

    // Then
    expect(page?.location).toBe('https://aido.kr/ko?utm_source=instagram');
  });

  // Given
  it.each([
    '/ko/unknown-private-id',
    '/ko/services',
    '/en/features/private',
    'javascript:secret',
    'http://[',
    'https://aido.kr/i',
    'https://aido.kr/i/a/b',
    'https://aido.kr/ko/invite/a/b',
  ])('공개 경로가 아닌 %s는 집계하지 않는다', (url) => {
    // When
    const page = AnalyticsPolicy.toPage(url, 'ko');

    // Then
    expect(page).toBeNull();
  });

  it.each(locales)('초대 코드를 경로와 캠페인 값 어디에도 남기지 않는다 (%s)', (locale) => {
    // Given
    const paths = ['i/BCD234', 'invite/BCD234', `${locale}/invite/BCD234`, `${locale}/invite`];

    for (const path of paths) {
      const url = `https://aido.kr/${path}?utm_content=BCD234&token=secret#private`;

      // When
      const page = AnalyticsPolicy.toPage(url, locale);

      // Then
      expect(page).toEqual({
        path: `/${locale}/invite`,
        location: `https://aido.kr/${locale}/invite`,
        type: 'invite',
        locale,
      });
    }
  });
});

describe('페이지별 분석 이벤트', () => {
  it('현재 언어를 다시 고른 경우와 허용하지 않은 속성은 전송하지 않는다', () => {
    // Given
    const page = AnalyticsPolicy.toPage('/ko', 'ko');
    if (!page) throw new Error('한국어 홈을 찾지 못했습니다.');
    const switchLanguage = { name: 'language_switch', target_locale: 'en' } as const;

    // When
    const changed = AnalyticsPolicy.eventForPage(page, switchLanguage);
    const same = AnalyticsPolicy.eventForPage(page, { ...switchLanguage, target_locale: 'ko' });
    const withMemberId = AnalyticsPolicy.eventForPage(page, {
      ...switchLanguage,
      memberId: 'private',
    });

    // Then
    expect(changed).toEqual(switchLanguage);
    expect(same).toBeNull();
    expect(withMemberId).toBeNull();
  });
});

describe('AnalyticsPolicy.toReferrer', () => {
  // Given
  it.each([
    ['https://google.com/search?q=private#personal', 'https://google.com'],
    ['https://aido.kr/i/BCD234', 'https://aido.kr'],
    ['javascript:secret', ''],
    ['', ''],
  ])('참조 주소의 경로와 쿼리를 제거하고 HTTP 출처만 남긴다 (%#)', (url, expected) => {
    // When
    const origin = AnalyticsPolicy.toReferrer(url);

    // Then
    expect(origin).toBe(expected);
  });
});
