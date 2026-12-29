// @vitest-environment happy-dom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getMessages } from '@/i18n/messages';

import { fetchInvitePreview } from '../apis/fetch-invite-preview';
import { inviteCodeSchema, type InvitePreview } from '../domains/invite.model';
import { InviteActions } from './invite-actions';
import { InviteGreeting } from './invite-greeting';

vi.mock('../apis/fetch-invite-preview', () => ({ fetchInvitePreview: vi.fn() }));

const { invite, storeButtons } = getMessages('ko');
const code = inviteCodeSchema.parse('BCD234');
let container: HTMLElement;
let root: Root;

beforeEach(() => {
  Reflect.set(globalThis, 'IS_REACT_ACT_ENVIRONMENT', true);
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

async function renderInvite() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  await act(async () => {
    root.render(
      <QueryClientProvider client={queryClient}>
        <InviteGreeting labels={invite} code={code} />
        <InviteActions labels={invite} storeButtons={storeButtons} locale="ko" code={code} />
      </QueryClientProvider>,
    );
  });
}

const title = () => container.querySelector('h1')?.textContent;
const playLink = () => container.querySelector('a[href*="play.google.com"]')?.getAttribute('href');
const shownCode = () => container.querySelector('[data-slot=invite-code]')?.textContent;

describe('초대 화면', () => {
  it('초대한 친구의 이름과 코드를 보여 준다', async () => {
    // Given
    vi.mocked(fetchInvitePreview).mockResolvedValueOnce({
      status: 'ready',
      inviter: { name: '마루', catKey: 'siamese' },
    });

    // When
    await renderInvite();

    // Then
    expect(title()).toBe('마루님이 아이두에 초대했어요');
    expect(shownCode()).toBe('BCD234');
    expect(playLink()).toContain('inviteCode%3DBCD234');
  });

  it('조회 중 코드를 보여 주다가 사용할 수 없다고 확인되면 표시와 스토어 전달을 함께 멈춘다', async () => {
    // Given
    const { promise, resolve } = Promise.withResolvers<InvitePreview>();
    vi.mocked(fetchInvitePreview).mockReturnValueOnce(promise);
    await renderInvite();
    expect(shownCode()).toBe('BCD234');
    expect(playLink()).toContain('inviteCode%3DBCD234');

    // When
    await act(async () => resolve({ status: 'failed', failure: 'unavailable' }));

    // Then
    expect(title()).toBe(invite.errors.unavailable.title);
    expect(shownCode()).not.toBe('BCD234');
    expect(playLink()).not.toContain('referrer=');
    expect(fetchInvitePreview).toHaveBeenCalledTimes(1);
  });

  it('바뀐 링크는 이유를 알리고 코드를 숨긴다', async () => {
    // Given
    vi.mocked(fetchInvitePreview).mockResolvedValueOnce({ status: 'failed', failure: 'changed' });

    // When
    await renderInvite();

    // Then
    expect(title()).toBe(invite.errors.changed.title);
    expect(container.textContent).not.toContain('BCD234');
    expect(playLink()).not.toContain('referrer=');
  });

  it('예상 밖 오류 뒤 다시 시도하면 한 번 더 조회해 모든 블록이 함께 풀린다', async () => {
    // Given
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.mocked(fetchInvitePreview)
      .mockRejectedValueOnce(new Error('schema bug'))
      .mockResolvedValueOnce({ status: 'ready', inviter: { name: '마루', catKey: null } });
    await renderInvite();
    expect(title()).toBe(invite.errors.renderError.title);
    expect(container.textContent).not.toContain('BCD234');
    expect(playLink()).not.toContain('referrer=');

    // When
    const retry = [...container.querySelectorAll('button')].find(
      (button) => button.textContent === invite.retry,
    );
    await act(async () => retry?.click());

    // Then
    expect(title()).toContain('마루');
    expect(shownCode()).toBe('BCD234');
    expect(playLink()).toContain('inviteCode%3DBCD234');
    expect(container.textContent).not.toContain(invite.retry);
    expect(fetchInvitePreview).toHaveBeenCalledTimes(2);
  });
});
