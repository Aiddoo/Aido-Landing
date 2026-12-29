import { afterEach, describe, expect, it, vi } from 'vitest';

import { inviteCodeSchema } from '../domains/invite.model';
import { fetchInvitePreview } from './fetch-invite-preview.server';

vi.mock('server-only', () => ({}));

const code = inviteCodeSchema.parse('BCD234');

afterEach(() => vi.unstubAllGlobals());

function stubFetch(response: Response | Error) {
  const fetchMock = vi.fn(async () => {
    if (response instanceof Error) throw response;
    return response;
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function success(inviter: unknown) {
  return Response.json({ success: true, data: { inviter }, timestamp: 1 });
}

describe('fetchInvitePreview', () => {
  it('쿠키·인증·referrer 없이 요청하고 캐시하지 않는다', async () => {
    // Given
    const fetchMock = stubFetch(success({ name: '마루', profileImage: null }));

    // When
    await fetchInvitePreview(code);

    // Then
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.aido.kr/v1/invites/BCD234',
      expect.objectContaining({
        method: 'GET',
        credentials: 'omit',
        cache: 'no-store',
        redirect: 'error',
        referrerPolicy: 'no-referrer',
      }),
    );
  });

  it('이름과 고양이만 남기고 다른 회원 정보는 버린다', async () => {
    // Given
    stubFetch(success({ name: '마루', userTag: 'MARU2026', profileImage: 'siamese' }));

    // When
    const preview = await fetchInvitePreview(code);

    // Then
    expect(preview).toEqual({
      status: 'ready',
      inviter: { name: '마루', catKey: 'siamese' },
    });
  });

  it('미리보기에 쓰지 않는 시간 정보가 없어도 친구를 표시한다', async () => {
    // Given
    stubFetch(
      Response.json({ success: true, data: { inviter: { name: '마루', profileImage: null } } }),
    );

    // When
    const preview = await fetchInvitePreview(code);

    // Then
    expect(preview).toEqual({ status: 'ready', inviter: { name: '마루', catKey: null } });
  });

  it.each(['https://example.org/avatar', '__proto__', 'constructor', 'toString', 'new_cat'])(
    '미등록 프로필 %s는 쿼리 캐시로 넘기지 않는다',
    async (profileImage) => {
      // Given
      stubFetch(success({ name: '마루', profileImage, catKey: 'black_cat', userTag: 'MARU2026' }));

      // When
      const preview = await fetchInvitePreview(code);

      // Then
      expect(preview).toEqual({ status: 'ready', inviter: { name: '마루', catKey: null } });
    },
  );

  it('이름이 없거나 아주 길어도 읽는다', async () => {
    const longName = '가'.repeat(80);
    stubFetch(success({ name: null, profileImage: null }));
    await expect(fetchInvitePreview(code)).resolves.toMatchObject({ inviter: { name: null } });
    stubFetch(success({ name: longName, profileImage: null }));
    await expect(fetchInvitePreview(code)).resolves.toMatchObject({ inviter: { name: longName } });
  });

  it.each([
    [404, 'INVITE_2101', 'notFound'],
    [410, 'INVITE_2102', 'changed'],
    [403, 'INVITE_2105', 'unavailable'],
    [400, 'INVITE_2102', 'changed'],
  ] as const)('%i %s는 %s로 알린다', async (status, errorCode, failure) => {
    stubFetch(Response.json({ success: false, error: { code: errorCode } }, { status }));
    await expect(fetchInvitePreview(code)).resolves.toEqual({ status: 'failed', failure });
  });

  it.each([
    [404, 'notFound'],
    [410, 'changed'],
    [403, 'unavailable'],
    [503, 'unknown'],
  ] as const)('본문이 없는 %i는 상태 코드로 구분한다', async (status, failure) => {
    stubFetch(new Response('', { status }));
    await expect(fetchInvitePreview(code)).resolves.toEqual({ status: 'failed', failure });
  });

  it.each([
    ['네트워크 오류', () => new TypeError('network')],
    ['봉투 없는 본문', () => Response.json({ inviter: { name: '마루', profileImage: null } })],
    ['필드가 빠진 본문', () => success({})],
    ['친구 이름이 숫자인 본문', () => success({ name: 5, profileImage: null })],
    [
      '성공이 아닌 본문',
      () =>
        Response.json({
          success: false,
          data: { inviter: { name: '마루', profileImage: 'siamese' } },
        }),
    ],
    ['JSON이 아닌 본문', () => new Response('<html>')],
  ])('%s도 reject하지 않고 unknown으로 알린다', async (_, createResponse) => {
    stubFetch(createResponse());
    await expect(fetchInvitePreview(code)).resolves.toEqual({
      status: 'failed',
      failure: 'unknown',
    });
  });
});
