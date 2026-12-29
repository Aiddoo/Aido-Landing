import { expect, type Page, test } from '@playwright/test';
import { z } from 'zod';

import { storeConsent, stubAnalyticsVendors } from './support/visitor';

const googleScript = `
window.__gaCommands = [];
const consume = (command) => window.__gaCommands.push(Array.from(command));
(window.dataLayer || []).forEach(consume);
window.dataLayer.push = (...commands) => { commands.forEach(consume); return window.__gaCommands.length; };
`;
const vercelScript = `
window.__vercelEvents = [];
let beforeSend;
const queue = window.vaq || [];
window.va = (type, properties) => {
  if (type === "beforeSend") beforeSend = properties;
  if (type === "pageview" || type === "event") {
    const event = { type: type === "pageview" ? "pageview" : "event", url: location.href };
    const result = beforeSend ? beforeSend(event) : null;
    if (result) window.__vercelEvents.push({ ...result, name: properties.name ?? null });
  }
};
queue.forEach(([type, properties]) => window.va(type, properties));
`;
const commandSchema = z.array(z.array(z.unknown()));
const vercelEventSchema = z.array(
  z.object({ type: z.string(), url: z.string(), name: z.string().nullable() }),
);

const mockVendors = (page: Page) =>
  stubAnalyticsVendors(page, { google: googleScript, vercel: vercelScript });

async function gaCommands(page: Page) {
  return commandSchema.parse(await page.evaluate(() => Reflect.get(window, '__gaCommands') ?? []));
}
async function gaEvents(page: Page, name: string) {
  return (await gaCommands(page)).filter(
    (command) => command[0] === 'event' && command[1] === name,
  );
}
async function consentCommands(page: Page) {
  return (await gaCommands(page)).filter((command) => command[0] === 'consent');
}
async function vercelEvents(page: Page) {
  return vercelEventSchema.parse(
    await page.evaluate(() => Reflect.get(window, '__vercelEvents') ?? []),
  );
}

async function openTrackedHome(page: Page) {
  await mockVendors(page);
  await storeConsent(page, 'accepted');
  await page.goto('/ko');
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(1);
  await expect.poll(async () => (await vercelEvents(page)).length).toBe(1);
}

test('동의하기 전에는 쿠키 없이 세고, 허용하면 분석 저장만 켠다', async ({ page }) => {
  await mockVendors(page);
  await page.goto('/ko?utm_source=instagram&email=private%40example.com');
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(1);
  const commands = await gaCommands(page);
  expect(commands[0]).toEqual([
    'consent',
    'default',
    {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
    },
  ]);
  expect(await consentCommands(page)).toHaveLength(1);
  expect((await gaEvents(page, 'page_view'))[0]?.[2]).toMatchObject({
    page_location: 'https://aido.kr/ko?utm_source=instagram',
    page_path: '/ko',
  });
  await expect.poll(async () => (await vercelEvents(page)).length).toBe(1);

  await page.getByRole('button', { name: '허용', exact: true }).click();
  await expect(page.getByRole('region', { name: '방문 통계 쿠키' })).toBeHidden();
  expect((await consentCommands(page)).at(-1)).toEqual([
    'consent',
    'update',
    { analytics_storage: 'granted' },
  ]);
});

test('저장한 동의를 측정 설정보다 먼저 되살리고 안내를 숨긴다', async ({ page }) => {
  await mockVendors(page);
  await storeConsent(page, 'accepted');
  await page.goto('/ko');
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(1);
  const commands = await gaCommands(page);
  const update = commands.findIndex((command) => command[1] === 'update');
  const config = commands.findIndex((command) => command[0] === 'config');
  expect(update).toBeGreaterThan(0);
  expect(update).toBeLessThan(config);
  await expect(page.getByRole('region', { name: '방문 통계 쿠키' })).toHaveCount(0);
});

test('거부하면 저장을 계속 막고, 바닥글에서 다시 고를 수 있다', async ({ page }) => {
  await mockVendors(page);
  await page.goto('/ko');
  await page.getByRole('button', { name: '거부', exact: true }).click();
  await page.reload();
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(1);
  expect(await consentCommands(page)).toHaveLength(1);
  await page.getByRole('button', { name: '쿠키 설정', exact: true }).click();
  await expect(page.getByRole('region', { name: '방문 통계 쿠키' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('region', { name: '방문 통계 쿠키' })).toHaveCount(0);
});

for (const preference of ['dnt', 'gpc'] as const) {
  test(`${preference} 신호가 있으면 Google 태그를 부르지 않고 쿠키 없는 집계만 한다`, async ({
    page,
  }) => {
    await mockVendors(page);
    const googleRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().startsWith('https://www.googletagmanager.com/'))
        googleRequests.push(request.url());
    });
    await storeConsent(page, 'accepted');
    await page.addInitScript((preference) => {
      Object.defineProperty(
        navigator,
        preference === 'dnt' ? 'doNotTrack' : 'globalPrivacyControl',
        { get: () => (preference === 'dnt' ? '1' : true) },
      );
    }, preference);
    await page.goto('/ko');
    await expect.poll(async () => (await vercelEvents(page)).length).toBe(1);
    await page.waitForLoadState('networkidle');
    expect(googleRequests).toEqual([]);
    expect(await gaCommands(page)).toEqual([]);
    await expect(page.getByRole('region', { name: '방문 통계 쿠키' })).toHaveCount(0);
    await page.getByRole('button', { name: '쿠키 설정', exact: true }).click();
    await expect(page.getByRole('button', { name: '허용', exact: true })).toBeDisabled();
  });
}

test.describe('초대 링크', () => {
  test.use({ locale: 'ko-KR' });

  test('초대 코드를 어느 분석 도구에도 보내지 않는다', async ({ page }) => {
    await mockVendors(page);
    await storeConsent(page, 'accepted');
    await page.goto('/i/BCD234?utm_campaign=BCD234');
    await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(1);
    await page.getByRole('button', { name: '초대 코드 복사' }).click();
    await expect.poll(async () => (await gaEvents(page, 'invite_code_copy')).length).toBe(1);
    const events = await vercelEvents(page);
    expect(events[0]?.url).toBe('https://aido.kr/ko/invite');
    expect(JSON.stringify([await gaCommands(page), events])).not.toContain('BCD234');
  });
});

test('이동마다 한 번씩 세고, 정해 둔 클릭만 두 도구에 보낸다', async ({ page }) => {
  await mockVendors(page);
  await storeConsent(page, 'accepted');
  await page.goto('/ko');
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(1);
  await page.evaluate(() =>
    document
      .querySelector<HTMLAnchorElement>('[data-analytics*=download_click]')
      ?.addEventListener('click', (event) => event.preventDefault()),
  );
  await page.locator('[data-analytics*=download_click]').first().click();
  await expect.poll(async () => (await gaEvents(page, 'download_click')).length).toBe(1);
  await page.locator('a[href="/ko/features/ai-todo"]').first().click();
  await expect(page).toHaveURL(/\/ko\/features\/ai-todo$/);
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(2);
  expect((await gaEvents(page, 'select_content'))[0]?.[2]).toMatchObject({
    item_id: 'ai-todo',
    content_type: 'feature_guide',
  });
  await expect
    .poll(async () => (await vercelEvents(page)).map((event) => event.name ?? event.type))
    .toEqual(['pageview', 'download_click', 'select_content', 'pageview']);
});

test('비공개 주소로 바뀐 직후의 클릭은 직전 공개 페이지의 이벤트로 보내지 않는다', async ({
  page,
}) => {
  // Given
  await openTrackedHome(page);
  const download = page.locator('[data-analytics*=download_click]').first();

  // When
  await download.evaluate((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
    window.history.pushState(null, '', '/ko/private-id?utm_source=hidden');
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
  await expect(page.getByRole('link', { name: 'English', exact: true })).toHaveAttribute(
    'href',
    '/en?utm_source=hidden',
  );
  await download.click();

  // Then
  expect(await gaEvents(page, 'download_click')).toEqual([]);
  expect(await gaEvents(page, 'page_view')).toHaveLength(1);
  expect(await vercelEvents(page)).toEqual([
    { type: 'pageview', url: 'https://aido.kr/ko', name: null },
  ]);
});

test('비공개 주소를 거쳐 같은 공개 페이지로 돌아오면 두 도구 모두 한 번씩 더 센다', async ({
  page,
}) => {
  // Given
  await openTrackedHome(page);

  // When
  await page.evaluate(() => window.history.pushState(null, '', '/ko/private-id?utm_source=hidden'));
  await expect(page.getByRole('link', { name: 'English', exact: true })).toHaveAttribute(
    'href',
    '/en?utm_source=hidden',
  );
  await page.goBack();

  // Then
  await expect.poll(async () => (await gaEvents(page, 'page_view')).length).toBe(2);
  expect((await gaEvents(page, 'page_view'))[1]?.[2]).toMatchObject({
    page_location: 'https://aido.kr/ko',
    page_referrer: '',
  });
  await expect
    .poll(() => vercelEvents(page))
    .toEqual([
      { type: 'pageview', url: 'https://aido.kr/ko', name: null },
      { type: 'pageview', url: 'https://aido.kr/ko', name: null },
    ]);
});

test('저장에 실패하면 알리고 분석 저장을 막아 둔다', async ({ page }) => {
  // Given
  await mockVendors(page);
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error('blocked storage');
    };
  });
  await page.goto('/ko');

  // When
  await page.getByRole('button', { name: '허용', exact: true }).click();

  // Then
  await expect(
    page.getByRole('status').filter({ hasText: '선택을 저장하지 못했어요' }),
  ).toBeVisible();
  await expect.poll(() => gaEvents(page, 'page_view')).toHaveLength(1);
  expect(await consentCommands(page)).toEqual([
    ['consent', 'default', expect.objectContaining({ analytics_storage: 'denied' })],
  ]);
});
