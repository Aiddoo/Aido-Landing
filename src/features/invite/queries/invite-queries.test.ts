import { dehydrate } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { inviteCodeSchema } from '../domains/invite.model';
import { getQueryClient } from './get-query-client';
import { getInvitePreviewQueryOptions } from './invite-queries';

const options = getInvitePreviewQueryOptions(inviteCodeSchema.parse('BCD234'));

afterEach(() => vi.unstubAllGlobals());

describe('초대 미리보기 쿼리', () => {
  it('코드마다 다른 키를 쓴다', () => {
    expect(options.queryKey).toEqual(['invite', 'preview', 'BCD234']);
  });

  it('실패도 결과로 캐시해 내려보내고, 다시 요청하지 않는다', async () => {
    // Given
    const fetchMock = vi.fn(async () => new Response('', { status: 410 }));
    vi.stubGlobal('fetch', fetchMock);
    const queryClient = getQueryClient();

    // When
    await queryClient.prefetchQuery(options);
    await queryClient.prefetchQuery(options);

    // Then
    const [query] = dehydrate(queryClient).queries;
    expect(query?.state.data).toEqual({ status: 'failed', failure: 'changed' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('진행 중인 조회도 내려보내 브라우저가 같은 요청을 다시 보내지 않는다', () => {
    // Given
    const pending = Promise.withResolvers<Response>();
    vi.stubGlobal('fetch', () => pending.promise);
    const queryClient = getQueryClient();

    // When
    void queryClient.prefetchQuery(options);

    // Then
    const [query] = dehydrate(queryClient).queries;
    expect(query?.state.status).toBe('pending');
    expect(query?.promise).toBeInstanceOf(Promise);
  });

  it('서버에서는 요청마다 새 캐시를 써 방문자끼리 섞이지 않는다', () => {
    expect(getQueryClient()).not.toBe(getQueryClient());
  });
});
