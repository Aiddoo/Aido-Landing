import { expect, type Page } from '@playwright/test';

import { getMessages } from '@/i18n/messages';

import { collectErrors, test } from './support/visitor';

// 서버가 부르는 API는 support/mock-invite-api.ts가 대신 답한다.
test.use({ locale: 'ko-KR' });

const title = (page: Page) => page.getByRole('heading', { level: 1 });
const inviteCode = (page: Page) => page.locator('[data-slot=invite-code]:visible');
const playLink = (page: Page) => page.locator('a[data-analytics*=google_play]:visible');
const copyButton = (page: Page) => page.getByRole('button', { name: '초대 코드 복사' });

for (const path of [
  '/i/BCD234',
  '/i/invalid',
  '/invite',
  '/invite/BCD234',
  '/ko/invite',
  '/en/invite',
  '/ko/invite/invalid',
  '/en/invite/invalid',
]) {
  test(`${path} 응답은 저장·색인·referrer 전송을 막는다`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    const headers = response.headers();
    expect(headers['content-security-policy']).not.toContain('https://api.aido.kr');
    expect(headers['referrer-policy']).toBe('no-referrer');
    expect(headers['cache-control']).toContain('no-store');
    expect(headers['x-robots-tag']).toBe('noindex, nofollow');
  });
}

test('초대 링크는 친구 이름·코드·스토어 링크를 서버에서 채워 보낸다', async ({ page }) => {
  const errors = collectErrors(page);
  const apiRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().startsWith('https://api.aido.kr/')) apiRequests.push(request.url());
  });

  const response = await page.goto('/i/BCD234');
  const html = (await response?.text()) ?? '';
  expect(html).toContain('마루님이 아이두에 초대했어요');
  expect(html, '화면에 쓰지 않는 회원 정보').not.toContain('MARU2026');
  expect(html, '정상 초대에 쓰지 않는 오류 문구').not.toContain(
    getMessages('ko').invite.errors.changed.title,
  );

  await expect(page).toHaveURL(/\/i\/BCD234$/);
  await expect(title(page)).toHaveText('마루님이 아이두에 초대했어요');
  await expect(page.getByRole('img', { name: '마루님의 고양이 프로필' })).toBeVisible();
  await expect(inviteCode(page)).toHaveText('BCD234');
  const referrer = encodeURIComponent('inviteCode=BCD234&utm_source=aido_landing');
  await expect(playLink(page)).toHaveAttribute('href', new RegExp(`referrer=${referrer}`));
  await expect(page.locator('a[data-analytics*=app_store]:visible')).toHaveAttribute(
    'href',
    /ppid=/,
  );
  expect(apiRequests, '브라우저가 다시 조회하지 않는다').toEqual([]);
  expect(errors).toEqual([]);
});

test('미등록 프로필 주소와 회원 식별값은 서버 응답과 브라우저에 전달하지 않는다', async ({
  page,
}) => {
  // Given
  const images: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'image') images.push(request.url());
  });

  // When
  const response = await page.goto('/ko/invite/PCT234');
  const html = await response?.text();

  // Then
  await expect(title(page)).toHaveText('하루님이 아이두에 초대했어요');
  await expect(page.getByRole('img', { name: '하루님의 고양이 프로필' })).toHaveAttribute(
    'src',
    /cat-default/,
  );
  expect(html).not.toMatch(/PRIVATE-SAMPLE|untrusted-icon/);
  expect(images.some((url) => url.includes('untrusted-icon'))).toBe(false);
});

test('한국어 브라우저에서도 영어 초대 페이지는 두 스토어를 영어로 연다', async ({ page }) => {
  // Given
  const appStore = page.locator('a[data-analytics*=app_store]:visible');

  // When
  await page.goto('/en/invite/BCD234');

  // Then
  await expect(appStore).toHaveAttribute('href', /[?&]l=en(&|$)/);
  await expect(playLink(page)).toHaveAttribute('href', /[?&]hl=en(&|$)/);
  await expect(playLink(page)).toHaveAttribute('href', /referrer=inviteCode%3DBCD234/);
});

test('소문자나 하이픈이 섞인 코드도 같은 초대로 연다', async ({ page }) => {
  await page.goto('/i/bcd-234');
  await expect(inviteCode(page)).toHaveText('BCD234');
});

test('초대를 보는 동안 다른 문서를 받지 않고 푸터를 누르면 약관이 열린다', async ({ page }) => {
  // Given
  await page.setViewportSize({ width: 1440, height: 920 });
  const documents = new Set<string>();
  page.on('request', (request) => {
    if (request.resourceType() !== 'fetch') return;
    const { pathname } = new URL(request.url());
    if (pathname === '/ko' || pathname.startsWith('/ko/')) documents.add(pathname);
  });

  // When
  await page.goto('/i/BCD234');
  await expect(copyButton(page)).toBeEnabled();
  const terms = page.locator('footer').getByRole('link', { name: '이용약관' });
  await terms.scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  const beforeClick = [...documents];
  await terms.click();

  // Then
  await expect(page).toHaveURL(/\/ko\/terms$/);
  await expect(title(page)).toBeVisible();
  expect(beforeClick).toEqual([]);
});

test('초대 코드를 복사한다', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/i/BCD234');
  await copyButton(page).click();
  await expect(page.getByText('초대 코드를 복사했어요')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('BCD234');
});

test.describe('자바스크립트가 꺼진 초대 화면', () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, greeting, code } of [
    { path: '/i/BCD234', greeting: '마루님이 아이두에 초대했어요', code: 'BCD234' },
    { path: '/en/invite/BCD234', greeting: '마루 invited you to Aido', code: 'BCD234' },
    { path: '/i/DWN555', greeting: '친구 정보를 불러오지 못했어요', code: 'DWN555' },
  ]) {
    test(`${path}는 조회 결과와 사용할 코드를 함께 보여 준다`, async ({ page }) => {
      // Given
      const heading = title(page);

      // When
      await page.goto(path);

      // Then
      await expect(heading).toHaveText(greeting);
      await expect(inviteCode(page)).toHaveText(code);
      await expect(playLink(page)).toHaveAttribute(
        'href',
        new RegExp(`referrer=inviteCode%3D${code}`),
      );
    });
  }

  for (const { code, reason } of [
    { code: 'CHNGD2', reason: '친구가 초대 링크를 새로 만들었어요' },
    { code: 'NTFND2', reason: '초대 코드를 찾을 수 없어요' },
    { code: 'BND222', reason: '지금은 초대를 받을 수 없어요' },
  ]) {
    test(`${code}는 쓸 수 없는 이유를 알리고 코드와 설치 리퍼러를 숨긴다`, async ({ page }) => {
      // Given
      const path = `/i/${code}`;

      // When
      await page.goto(path);

      // Then
      await expect(playLink(page)).not.toHaveAttribute('href', /referrer=/);
      await expect(inviteCode(page)).not.toHaveText(code);
      await expect(title(page)).toHaveText(reason);
    });
  }
});

for (const { code, reason } of [
  { code: 'CHNGD2', reason: '친구가 초대 링크를 새로 만들었어요' },
  { code: 'NTFND2', reason: '초대 코드를 찾을 수 없어요' },
  { code: 'AEIOU2', reason: '초대 링크를 확인해 주세요' },
]) {
  test(`쓸 수 없는 코드(${code})는 이유를 알리고 어디에도 싣지 않는다`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(`/i/${code}`);
    await expect(title(page)).toHaveText(reason);
    await expect(copyButton(page)).toBeDisabled();
    await expect(playLink(page)).toHaveAttribute('href', /listing=invite/);
    await expect(playLink(page)).not.toHaveAttribute('href', /referrer=/);
    expect(errors).toEqual([]);
  });
}

test('API가 답하지 않으면 코드는 그대로 쓸 수 있다', async ({ page }) => {
  await page.goto('/i/DWN555');
  await expect(title(page)).toHaveText('친구 정보를 불러오지 못했어요');
  await expect(copyButton(page)).toBeEnabled();
  await expect(playLink(page)).toHaveAttribute('href', /DWN555/);
});
