import { describe, expect, it } from 'vitest';

import { analyticsConfigSchema, analyticsEventSchema, AnalyticsPolicy } from './analytics.model';

describe('analyticsEventSchema', () => {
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
    expect(analyticsEventSchema.safeParse(event).success).toBe(true);
  });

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
    expect(analyticsEventSchema.safeParse(event).success).toBe(false);
  });
});

describe('analyticsConfigSchema', () => {
  it('공개 GA4 측정 ID 형식이 아니면 거부한다', () => {
    const config = { providers: [{ id: 'ga4', measurementId: 'secret' }] };
    expect(analyticsConfigSchema.safeParse(config).success).toBe(false);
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
    const analytics = AnalyticsPolicy.toAttributes(event)['data-analytics'];

    // Then
    expect(AnalyticsPolicy.parseAttributes(analytics)).toEqual(event);
  });

  it.each([
    '{bad json',
    undefined,
    '{"name":"invite_code_copy","copy_result":"manual","code":"BCD234"}',
  ])('읽을 수 없는 속성은 버린다 (%#)', (attribute) => {
    expect(AnalyticsPolicy.parseAttributes(attribute)).toBeNull();
  });
});

describe('AnalyticsPolicy.toPage', () => {
  it.each(
    (['ko', 'en'] as const).flatMap((locale) =>
      [
        '',
        '/features',
        '/compare',
        '/features/ai-todo',
        '/features/voice-notes',
        '/patch-notes',
        '/patch-notes/1-19-0',
        '/privacy',
        '/account-deletion',
      ].map((route) => ({ locale, route })),
    ),
  )('/$locale$route에서 개인정보가 담긴 쿼리와 해시를 지운다', ({ locale, route }) => {
    // Given
    const url = `https://aido.kr/${locale}${route}?email=private%40example.com&token=secret#private`;

    // When
    const page = AnalyticsPolicy.toPage(url, locale);

    // Then
    expect(page).toMatchObject({
      path: `/${locale}${route}`,
      location: `https://aido.kr/${locale}${route}`,
      locale,
    });
  });

  it('주소의 언어를 먼저 쓰고, 없으면 화면 언어로 집계한다', () => {
    expect(AnalyticsPolicy.toPage('/en/features', 'ko')).toMatchObject({
      path: '/en/features',
      type: 'features',
    });
    expect(AnalyticsPolicy.toPage('/', 'en')?.path).toBe('/en');
  });

  it('버전별 소개도 패치노트로 집계한다', () => {
    expect(AnalyticsPolicy.toPage('/ko/patch-notes/1-19-0', 'ko')?.type).toBe('patch_notes');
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
    expect(AnalyticsPolicy.toPage(url, 'ko')).toBeNull();
  });

  it.each(['ko', 'en'] as const)('초대 코드는 어디에도 남기지 않는다 (%s)', (locale) => {
    for (const path of ['i/BCD234', 'invite/BCD234', `${locale}/invite/BCD234`]) {
      // When
      const page = AnalyticsPolicy.toPage(
        `https://aido.kr/${path}?utm_content=BCD234&token=secret#private`,
        locale,
      );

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
  it('외부 유입 주소는 도메인까지만 남긴다', () => {
    expect(AnalyticsPolicy.toReferrer('https://google.com/search?q=private#personal')).toBe(
      'https://google.com',
    );
    expect(AnalyticsPolicy.toReferrer('javascript:secret')).toBe('');
    expect(AnalyticsPolicy.toReferrer('')).toBe('');
  });
});
