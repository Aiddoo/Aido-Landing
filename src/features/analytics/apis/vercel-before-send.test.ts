import { describe, expect, it } from 'vitest';

import { createVercelBeforeSend } from './vercel-before-send';

describe('createVercelBeforeSend', () => {
  it('페이지뷰와 이벤트의 주소에서 초대 코드를 지운다', () => {
    const beforeSend = createVercelBeforeSend('ko');
    expect(beforeSend({ type: 'pageview', url: 'https://aido.kr/i/BCD234?x=1' })).toEqual({
      type: 'pageview',
      url: 'https://aido.kr/ko/invite',
    });
    expect(beforeSend({ type: 'event', url: 'https://aido.kr/en/invite/BCD234' })).toEqual({
      type: 'event',
      url: 'https://aido.kr/en/invite',
    });
  });

  it('모르는 경로와 연속된 같은 페이지뷰는 보내지 않는다', () => {
    // Given
    const beforeSend = createVercelBeforeSend('ko');
    const home = { type: 'pageview', url: 'https://aido.kr/ko' } as const;

    // When / Then
    expect(beforeSend({ type: 'pageview', url: 'https://aido.kr/ko/private-id' })).toBeNull();
    expect(beforeSend(home)).toEqual(home);
    expect(beforeSend(home)).toBeNull();
    expect(beforeSend({ type: 'event', url: home.url })).toEqual({ type: 'event', url: home.url });
  });
});
