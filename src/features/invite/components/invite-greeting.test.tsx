// @vitest-environment happy-dom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { getMessages } from '@/i18n/messages';

import type { InvitePreview } from '../domains/invite.model';
import { InviteGreeting } from './invite-greeting';

const { invite } = getMessages('ko');

function renderGreeting(preview: InvitePreview | null) {
  const html = renderToStaticMarkup(<InviteGreeting labels={invite} preview={preview} />);
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('서버에서 그리는 초대 인사말', () => {
  it('초대한 친구 이름의 특수 문자를 글자로만 표시한다', () => {
    // Given
    const inviter = { name: '<b>마루</b> $&', catKey: null };

    // When
    const greeting = renderGreeting({ status: 'ready', inviter });

    // Then
    expect(greeting.querySelector('h1')?.textContent).toBe(
      '<b>마루</b> $&님이 아이두에 초대했어요',
    );
    expect(greeting.querySelector('b')).toBeNull();
    expect(greeting.querySelector('img')?.getAttribute('alt')).toBe(
      '<b>마루</b> $&님의 고양이 프로필',
    );
  });

  it('이름이 비어 있으면 기본 인사와 기본 고양이 설명을 쓴다', () => {
    // Given
    const inviter = { name: null, catKey: null };

    // When
    const greeting = renderGreeting({ status: 'ready', inviter });

    // Then
    expect(greeting.querySelector('h1')?.textContent).toBe(invite.titleFallback);
    expect(greeting.querySelector('img')?.getAttribute('alt')).toBe(invite.avatarAltFallback);
  });

  it.each(['changed', 'notFound', 'unavailable', 'unknown'] as const)(
    '조회 결과가 %s이면 해당 이유를 첫 HTML에 표시한다',
    (failure) => {
      // Given
      const reason = invite.errors[failure];

      // When
      const greeting = renderGreeting({ status: 'failed', failure });

      // Then
      expect(greeting.querySelector('h1')?.textContent).toBe(reason.title);
      expect(greeting.querySelector('p')?.textContent).toBe(reason.description);
    },
  );

  it('화면 오류에서 다시 시도를 누르면 라우트에 한 번 더 렌더링을 요청한다', () => {
    // Given
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    const retry = vi.fn();
    const container = document.createElement('div');
    const root = createRoot(container);
    try {
      act(() => {
        root.render(
          <InviteGreeting.Error
            message={invite.errors.renderError}
            retry={{ label: invite.retry, onClick: retry }}
          />,
        );
      });

      // When
      const button = container.querySelector('button');
      act(() => button?.click());

      // Then
      expect(button?.textContent).toBe(invite.retry);
      expect(retry).toHaveBeenCalledTimes(1);
    } finally {
      act(() => root.unmount());
      vi.unstubAllGlobals();
    }
  });
});
