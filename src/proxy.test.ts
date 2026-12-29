import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { proxy } from './proxy';

function request(path: string, headers: Record<string, string> = { 'accept-language': 'ko-KR' }) {
  return proxy(new NextRequest(`https://aido.kr${path}`, { headers }));
}

function rewriteTarget(path: string, headers?: Record<string, string>) {
  const target = request(path, headers).headers.get('x-middleware-rewrite');
  if (target === null) return null;
  const { pathname, search } = new URL(target);
  return pathname + search;
}

describe('초대 링크', () => {
  it.each(['/i/BCD234', '/i/bcd-234', '/i/BCD234/'])(
    '%s는 정규화한 코드 페이지로 보낸다',
    (path) => {
      expect(rewriteTarget(path)).toBe('/ko/invite/BCD234');
    },
  );

  it.each(['/i/AEIOU2', '/i/BCD2%', '/i/BCD2345', '/i/BC%C3%9F23'])(
    '형식이 틀린 %s는 정적 초대 페이지로 보낸다',
    (path) => {
      expect(rewriteTarget(path)).toBe('/ko/invite');
    },
  );

  it('주소에 붙은 쿼리는 버리고, 응답을 공유 캐시에 남기지 않는다', () => {
    // When
    const response = request('/i/BCD234?next=https://example.com');

    // Then
    expect(response.headers.get('x-middleware-rewrite')).toBe('https://aido.kr/ko/invite/BCD234');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
  });
});

describe('언어 고르기', () => {
  it.each([
    ['en;q=0,ko;q=1', '/ko'],
    ['ko-KR;q=0.4, en-US;q=0.9', '/en'],
    ['fr;q=1, en-GB;q=0.8, ko;q=0.8', '/en'],
    ['en;q=2, ko', '/ko'],
    ['ko;q=0, *;q=0.8', '/en'],
  ])('지원 언어의 선호도와 순서에 맞춰 %s를 %s로 연다', (acceptLanguage, destination) => {
    // Given
    const headers = { 'accept-language': acceptLanguage };

    // When
    const target = rewriteTarget('/', headers);

    // Then
    expect(target).toBe(destination);
  });

  it('쿠키, 브라우저 언어, 한국어 순으로 고른다', () => {
    expect(rewriteTarget('/', { cookie: 'NEXT_LOCALE=en', 'accept-language': 'ko' })).toBe('/en');
    expect(rewriteTarget('/privacy', { 'accept-language': 'en-US,en;q=0.9' })).toBe('/en/privacy');
    expect(rewriteTarget('/', { 'accept-language': 'fr-FR' })).toBe('/ko');
  });

  it('언어가 있는 주소는 그대로 두고 그 언어를 기억한다', () => {
    // When
    const response = request('/en/features');

    // Then
    expect(response.headers.get('x-middleware-rewrite')).toBeNull();
    expect(response.cookies.get('NEXT_LOCALE')?.value).toBe('en');
  });

  it('이미 같은 언어를 기억하면 쿠키를 다시 쓰지 않는다', () => {
    expect(request('/', { cookie: 'NEXT_LOCALE=ko' }).cookies.get('NEXT_LOCALE')).toBeUndefined();
  });
});
