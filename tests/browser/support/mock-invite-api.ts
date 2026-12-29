/**
 * 테스트 서버가 부르는 초대 API를 흉내 낸다. 운영 API에 요청하지 않으면서 서버에서 조회한 결과가
 * 화면까지 오는지 본다. `playwright.config.ts`가 `node --import`로 Next.js보다 먼저 불러온다.
 */
const INVITE_API = 'https://api.aido.kr/v1/invites/';

const responses: Record<string, () => Response> = {
  BCD234: () =>
    Response.json({
      success: true,
      data: { inviter: { name: '마루', userTag: 'MARU2026', profileImage: 'siamese' } },
      timestamp: 1,
    }),
  PCT234: () =>
    Response.json({
      success: true,
      data: {
        inviter: {
          name: '하루',
          userTag: 'PRIVATE-SAMPLE',
          profileImage: 'https://example.org/untrusted-icon.webp',
        },
      },
    }),
  CHNGD2: () => Response.json({ success: false, error: { code: 'INVITE_2102' } }, { status: 410 }),
  NTFND2: () => Response.json({ success: false, error: { code: 'INVITE_2101' } }, { status: 404 }),
  BND222: () => Response.json({ success: false, error: { code: 'INVITE_2105' } }, { status: 403 }),
  DWN555: () => new Response('', { status: 503 }),
};

const originalFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = input instanceof Request ? input.url : String(input);
  if (!url.startsWith(INVITE_API)) return originalFetch(input, init);
  const code = url.slice(INVITE_API.length);
  const respond = responses[code];
  if (respond === undefined) throw new Error(`준비하지 않은 초대 코드: ${url}`);
  if (code === 'BND222' || code === 'BCD234')
    await new Promise((resolve) => setTimeout(resolve, 150));
  return respond();
};

export {};
