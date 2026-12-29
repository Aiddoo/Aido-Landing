import { expect, type Page } from '@playwright/test';

import { SITE_URL } from '@/lib/seo';

import { collectErrors, test } from './support/visitor';

const PHONE = { width: 390, height: 844 };

test('언어 없는 주소는 브라우저 언어로 같은 페이지를 열고 주소를 유지한다', async ({ request }) => {
  // Given
  const paths = [
    '/',
    '/terms',
    '/privacy',
    '/account-deletion',
    '/patch-notes',
    '/features',
    '/features/widgets',
    '/compare',
  ];

  for (const path of paths) {
    // When
    const response = await request.get(`${path}?utm_source=test`, {
      headers: { 'accept-language': 'en-US,ko;q=0.7' },
      maxRedirects: 0,
    });

    // Then
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect(html).toContain('<html lang="en"');
    expect(html).toContain(`rel="canonical" href="${SITE_URL}/en${path === '/' ? '' : path}"`);
    expect(response.headers()['cache-control'], path).toBe('private, no-store');
  }
});

test('언어 없는 주소로 이동할 때 서버 컴포넌트 응답도 공유 캐시에 남기지 않는다', async ({
  request,
}) => {
  // Given
  const headers = { rsc: '1', 'accept-language': 'en' };

  // When
  const response = await request.get('/features/widgets?_rsc', { headers, maxRedirects: 0 });

  // Then
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/x-component');
  expect(response.headers()['cache-control']).toBe('private, no-store');
});

test('등록되지 않은 언어와 상세 주소는 404로 응답한다', async ({ request }) => {
  // Given
  const paths = ['/fr', '/ko/features/unknown', '/en/patch-notes/unknown'];

  for (const path of paths) {
    // When
    const response = await request.get(path);

    // Then
    expect(response.status(), path).toBe(404);
  }
});

const mainNavigation = (page: Page) => page.getByRole('navigation', { name: '주요 메뉴' });

async function openMobileMenu(page: Page) {
  await page.getByRole('button', { name: '메뉴 열기' }).click();
  return page.getByRole('dialog', { name: '메뉴' });
}

async function scrollInstantly(page: Page, top: number) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(top - 2);
}

async function markClientNavigation(page: Page) {
  await page.evaluate(() => {
    Object.assign(window, { clientNavigationMarker: true });
  });
}

async function expectClientNavigation(page: Page) {
  expect(await page.evaluate(() => 'clientNavigationMarker' in window), 'full page reload').toBe(
    true,
  );
}

/** 부드럽게 굴러가는 중일 수 있어 멈출 때까지 기다린다. */
async function expectBelowHeader(page: Page, selector: string) {
  const readGap = () =>
    page.evaluate((target) => {
      const top = document.querySelector(target)?.getBoundingClientRect().top ?? -1;
      return top - (document.querySelector('header')?.getBoundingClientRect().bottom ?? 0);
    }, selector);
  await expect.poll(readGap).toBeLessThan(200);
  expect(await readGap()).toBeGreaterThanOrEqual(0);
}

test('본문의 가이드 링크는 가이드 맨 위에서 열리고 뒤로 가면 보던 위치로 돌아와요', async ({
  page,
}) => {
  await page.goto('/ko');
  const link = page.getByRole('link', { name: '전체 비교 보기' });
  await link.scrollIntoViewIfNeeded();
  await markClientNavigation(page);
  const homeScroll = await page.evaluate(() => scrollY);
  await link.click();
  await expect(page).toHaveURL(/\/ko\/features\//);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expectClientNavigation(page);
  await page.goBack();
  await expect(page).toHaveURL(/\/ko$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(homeScroll - 200);
});

test('푸터 링크는 새 페이지 맨 위에서 시작해요', async ({ page }) => {
  await page.goto('/ko/privacy');
  const link = page.locator('footer').getByRole('link', { name: '이용약관' });
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/ko\/terms$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('어느 페이지에서나 앱 다운로드는 그 페이지의 내려받기로 가고 제목이 포커스를 받아요', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const path of ['/ko/features', '/ko/privacy']) {
    await page.goto(path);
    await page
      .locator('[data-slot=site-header]')
      .getByRole('link', { name: '앱 다운로드' })
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}#download$`));
    await expect(page.locator('#download h2')).toBeFocused();
    await expect(page.locator('#download h2')).toBeInViewport();
  }
});

test('다른 페이지의 앵커로 오면 그 섹션 제목이 머리글 아래에 보이고 포커스를 받아요', async ({
  page,
}) => {
  await page.goto('/ko#faq');
  await expect(page.locator('#faq h2')).toBeFocused();
  await expectBelowHeader(page, '#faq');
});

test('잘린 앵커로 들어와도 페이지를 읽고 다운로드로 이동할 수 있다', async ({ page }) => {
  // Given
  const errors = collectErrors(page);
  await page.setViewportSize({ width: 1280, height: 900 });

  // When
  await page.goto('/ko#download%');
  await expect(page.locator('h1 button')).toBeEnabled();
  await page.locator('header').getByRole('link', { name: '앱 다운로드' }).click();

  // Then
  await expect(page.locator('#download-title')).toBeFocused();
  expect(errors).toEqual([]);
});

test('주요 메뉴는 새로고침 없이 이동하고 현재 위치를 알려요', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/ko');
  await markClientNavigation(page);
  for (const { name, path } of [
    { name: '기능 소개', path: '/ko/features' },
    { name: '친구 초대', path: '/ko/features/friend-invite' },
    { name: '앱 비교', path: '/ko/compare' },
    { name: '패치노트', path: '/ko/patch-notes' },
  ]) {
    await mainNavigation(page).getByRole('link', { name }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(mainNavigation(page).locator('[aria-current=page]')).toHaveText(name);
  }
  await expectClientNavigation(page);
});

test('예전 서비스 주소는 기능 소개로 영구 이동해요', async ({ page }) => {
  const response = await page.goto('/ko/services');
  expect(response?.url()).toMatch(/\/ko\/features$/);
  expect(response?.request().redirectedFrom()?.url()).toMatch(/\/ko\/services$/);
});

test('건너뛰기 링크는 본문으로 포커스를 옮겨요', async ({ page }) => {
  await page.goto('/ko/features');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#content$/);
  await expect(page.locator('main h1')).toBeFocused();
});

test('모바일 메뉴는 키보드로 여닫고 포커스를 여는 버튼으로 돌려줘요', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('/ko');
  const trigger = page.getByRole('button', { name: '메뉴 열기' });
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: '메뉴' });
  await expect(dialog.getByRole('button', { name: '메뉴 닫기' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});

test('모바일 메뉴의 앱 다운로드는 메뉴를 닫고 내려받기로 이동해요', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('/ko/features');
  const dialog = await openMobileMenu(page);
  await expect(dialog.locator('[aria-current=page]')).toHaveText('기능 소개');
  await dialog.getByRole('link', { name: '앱 다운로드' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/\/ko\/features#download$/);
  await expect(page.locator('#download h2')).toBeFocused();
  await expect(page.locator('#download h2')).toBeInViewport();
});

test('모바일 메뉴로 가이드 페이지에 가면 맨 위에서 시작해요', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('/ko');
  await scrollInstantly(page, 2400);
  const dialog = await openMobileMenu(page);
  await dialog.getByRole('link', { name: '할 일 공유' }).click();
  await expect(page).toHaveURL(/\/ko\/features\/shared-todo$/);
  await expect(dialog).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('메뉴를 여러 번 쓰고 페이지를 옮겨도 창이나 오류가 남지 않아요', async ({ page }) => {
  const errors = collectErrors(page);
  await page.setViewportSize(PHONE);
  await page.goto('/ko/features/friend-invite');
  for (const name of ['기능 소개', '패치노트']) {
    const dialog = await openMobileMenu(page);
    await dialog.getByRole('link', { name }).click();
    await expect(dialog).toHaveCount(0);
  }
  for (let index = 0; index < 3; index += 1) {
    const dialog = await openMobileMenu(page);
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('외부 링크는 새 탭으로 열리고 안내를 읽어 줘요', async ({ page }) => {
  await page.goto('/ko');
  const external = page.locator('footer a[target=_blank], [data-slot=store-button]');
  expect(await external.count()).toBeGreaterThanOrEqual(4);
  for (const link of await external.all()) {
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toContainText('새 창에서 열려요');
  }
});

test('언어 전환은 보던 위치를 지키고 캠페인 값과 앵커만 가져가요', async ({ page }) => {
  await page.goto('/ko/features/ai-todo?utm_source=instagram&email=private%40example.com#download');
  const english = page.getByRole('link', { name: 'English', exact: true });
  await expect(english).toHaveAttribute(
    'href',
    '/en/features/ai-todo?utm_source=instagram#download',
  );
  await page.goto('/ko/features/ai-todo');
  await scrollInstantly(page, 500);
  await english.click();
  await expect(page).toHaveURL(/\/en\/features\/ai-todo$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
});

test('고른 언어를 기억하고, 미리 읽기와 재방문에는 쿠키를 다시 쓰지 않아요', async ({
  request,
}) => {
  const first = await request.get('/ko');
  expect(first.headers()['set-cookie']).toContain('NEXT_LOCALE=ko');
  const repeat = await request.get('/ko/features');
  expect(repeat.headers()['set-cookie']).toBeUndefined();
  const prefetch = await request.get('/en/features', { headers: { purpose: 'prefetch' } });
  expect(prefetch.headers()['set-cookie']).toBeUndefined();
  const home = await request.get('/');
  expect(home.headers()['cache-control']).toContain('no-store');
  expect(await home.text()).toContain('lang="ko"');
  const changed = await request.get('/en');
  expect(changed.headers()['set-cookie']).toContain('NEXT_LOCALE=en');
  expect(await (await request.get('/')).text()).toContain('lang="en"');
});

test('뒤로 가면 스크롤한 이전 위치로 바로 돌아와요', async ({ page }) => {
  await page.goto('/ko');
  await page.mouse.move(640, 450);
  for (let step = 0; step < 12; step += 1) {
    await page.mouse.wheel(0, 250);
    await page.waitForTimeout(60);
  }
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(2000);
  await page.waitForTimeout(1200);
  const before = await page.evaluate(() => scrollY);
  const link = page.locator("a[href*='/features/']").filter({ visible: true }).first();
  await link.evaluate((element) => {
    if (element instanceof HTMLElement) element.click();
  });
  await expect(page).toHaveURL(/\/ko\/features\//);
  await page.goBack();
  await expect(page).toHaveURL(/\/ko$/);
  await expect
    .poll(() => page.evaluate(() => scrollY), { intervals: [50], timeout: 400 })
    .toBeGreaterThan(before - 100);
  expect(await page.evaluate(() => scrollY)).toBeLessThan(before + 100);
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`지금 보는 페이지의 링크는 맨 위로 올라가고 본문 제목에 포커스를 줘요 (${reducedMotion})`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.setViewportSize(PHONE);
    await page.goto('/ko/patch-notes');
    await scrollInstantly(page, 1500);
    const dialog = await openMobileMenu(page);
    await dialog.getByRole('link', { name: '패치노트' }).click();
    await expect(dialog).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.locator('main h1')).toBeFocused();
  });
}

test('데스크톱 헤더 링크와 홈 로고도 같은 페이지면 맨 위로 올라가요', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/en/patch-notes');
  await scrollInstantly(page, 1500);
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Patch notes' })
    .click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator('main h1')).toBeFocused();
  await page.goto('/en');
  await scrollInstantly(page, 1500);
  await page.locator('[data-slot=site-brand]').click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator('main h1')).toBeFocused();
});
