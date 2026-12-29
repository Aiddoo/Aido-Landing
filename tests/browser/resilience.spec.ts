import { expect, type Page } from '@playwright/test';

import { collectErrors, test } from './support/visitor';

/** Core Web Vitals의 '좋음' 기준 */
const GOOD_CLS = 0.1;

async function observeLayoutShift(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    let value = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (Reflect.get(entry, 'hadRecentInput') === false)
          value += Number(Reflect.get(entry, 'value'));
      Reflect.set(window, '__cls', value);
    }).observe({ type: 'layout-shift', buffered: true });
  });
  return () => page.evaluate(() => Number(Reflect.get(window, '__cls') ?? 0));
}

test('폰트를 못 받아도 글이 보이고 자리가 밀리지 않는다', async ({ page }) => {
  const readLayoutShift = await observeLayoutShift(page);
  await page.route('**/*.woff2', (route) => route.abort());
  await page.goto('/ko');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-device=iphone] img').first()).toBeVisible();
  expect(await readLayoutShift()).toBeLessThanOrEqual(GOOD_CLS);
});

test('폰트가 늦게 와도 자리가 밀리지 않고, 다시 방문해도 같다', async ({ page }) => {
  const readLayoutShift = await observeLayoutShift(page);
  await page.route('**/*.woff2', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2_500));
    await route.continue();
  });
  await page.goto('/ko', { waitUntil: 'domcontentloaded' });
  const readHeading = async () => {
    const box = await page.locator('h1').boundingBox();
    return { x: box?.x, y: box?.y, height: box?.height };
  };
  const heading = await readHeading();
  await page.evaluate(() => document.fonts.ready);
  expect(await readHeading()).toEqual(heading);
  expect(await readLayoutShift()).toBeLessThanOrEqual(GOOD_CLS);

  await page.unroute('**/*.woff2');
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
  expect(await readLayoutShift()).toBeLessThanOrEqual(GOOD_CLS);
});

async function delayScripts(page: Page) {
  const scripts = Promise.withResolvers<void>();
  await page.route('**/_next/static/chunks/**/*.js', async (route) => {
    await scripts.promise;
    await route.continue();
  });
  return scripts.resolve;
}

test.describe('모바일 첫 방문', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('스크립트가 오기 전에 앱 다운로드를 누르면 스토어 버튼이 가려지지 않는다', async ({
    page,
  }) => {
    // Given
    const releaseScripts = await delayScripts(page);
    const menu = page.locator('[data-slot=mobile-menu]');
    const store = page.locator('#download a[href*="apps.apple.com"]');

    // When
    try {
      await page.goto('/ko', { waitUntil: 'commit' });
      await menu.locator('summary').tap();
      await menu.getByRole('link', { name: '앱 다운로드' }).tap();
      await expect(page).toHaveURL(/#download$/);
    } finally {
      releaseScripts();
    }

    // Then
    await expect(page.locator('h1 button')).toBeEnabled();
    await expect(menu.getByRole('navigation')).toBeHidden();
    await expect(page.locator('#download-title')).toBeFocused();
    await store.tap({ trial: true });
  });

  for (const closeWith of ['터치', 'Escape']) {
    test(`스크립트가 오기 전 첫 터치로 연 메뉴를 로드 뒤 ${closeWith}로 닫는다`, async ({
      page,
    }) => {
      // Given
      const errors = collectErrors(page);
      const releaseScripts = await delayScripts(page);
      const menu = page.locator('[data-slot=mobile-menu]');
      const trigger = menu.getByLabel('메뉴 열기', { exact: true });
      const features = menu.getByRole('link', { name: '기능 소개', exact: true });

      // When
      try {
        await page.goto('/ko', { waitUntil: 'commit' });
        await expect(trigger).toBeVisible();
        const point = await trigger.evaluate((element) => {
          const { x, y, width, height } = element.getBoundingClientRect();
          return { x: x + width / 2, y: y + height / 2 };
        });
        await page.touchscreen.tap(point.x, point.y);
        await expect(features).toBeVisible();
      } finally {
        releaseScripts();
      }

      // Then
      await expect(page.locator('h1 button')).toBeEnabled();
      await expect(features).toBeVisible();
      if (closeWith === 'Escape') {
        await features.focus();
        await page.keyboard.press('Escape');
      } else {
        await trigger.tap();
      }
      await expect(features).toBeHidden();
      const sheetTrigger = menu.getByRole('button', { name: '메뉴 열기' });
      if (closeWith === 'Escape') await expect(sheetTrigger).toBeFocused();
      await sheetTrigger.tap();
      await expect(page.getByRole('dialog', { name: '메뉴' })).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
});

test('메뉴 코드를 못 받으면 기본 메뉴로 대신한다', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ko');
  await page.waitForLoadState('networkidle');
  await page.route('**/_next/static/chunks/**', (route) => route.abort());
  await page.getByRole('button', { name: '메뉴 열기' }).click();
  const fallback = page.locator('[data-slot=mobile-menu-enhanced] details');
  await expect(fallback.getByRole('navigation')).toBeVisible();
  await fallback.locator('summary').click();
  await expect(fallback.getByRole('navigation')).toBeHidden();
});

async function openMenuWhileReading(page: Page) {
  const menu = page.locator('[data-slot=mobile-menu]');
  const trigger = menu.locator('summary');
  await page.evaluate(() => window.scrollTo(0, window.innerHeight));
  await expect(trigger).toBeInViewport({ ratio: 1 });
  await trigger.click();
  return menu;
}

test.describe('자바스크립트가 꺼져 있을 때', () => {
  test.use({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });

  test('다운로드 주소로 들어와 본문을 읽다가 메뉴로 다시 다운로드에 갈 수 있다', async ({
    page,
  }) => {
    // Given
    await page.goto('/ko#download');
    await expect(page.locator('#download-title')).toBeInViewport();

    // When
    const menu = await openMenuWhileReading(page);
    await expect(menu.getByRole('link', { name: '기능 소개', exact: true })).toBeInViewport();
    await menu.getByRole('link', { name: '앱 다운로드' }).click();

    // Then
    await expect(page.locator('#download')).toBeFocused();
    await expect(page.locator('#download-title')).toBeInViewport();
  });

  test('태블릿 머리글에서 다운로드로 이동한 후에도 본문에서 메뉴를 열 수 있다', async ({
    page,
  }) => {
    // Given
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/ko');
    const header = page.locator('[data-slot=site-header]');

    // When
    await header.getByRole('link', { name: '앱 다운로드' }).click();
    await expect(page.locator('#download-title')).toBeInViewport();
    const menu = await openMenuWhileReading(page);

    // Then
    await expect(menu.getByRole('link', { name: '기능 소개', exact: true })).toBeInViewport();
  });

  test('본문을 읽다가 고정 메뉴에서 앱 다운로드로 이동해 두 스토어 링크를 누를 수 있다', async ({
    page,
  }) => {
    // Given
    await page.goto('/ko');

    // When
    const menu = await openMenuWhileReading(page);
    await menu.getByRole('link', { name: '앱 다운로드' }).click();

    // Then
    await expect(page).toHaveURL(/#download$/);
    const stores = page.locator('#download [data-slot=store-buttons] a');
    await expect(stores).toHaveCount(2);
    await expect
      .poll(() =>
        stores.evaluateAll((links) =>
          links.map((link) => {
            const { x, y, width, height } = link.getBoundingClientRect();
            return link.contains(document.elementFromPoint(x + width / 2, y + height / 2));
          }),
        ),
      )
      .toEqual([true, true]);
  });

  test('메뉴와 FAQ가 열린다', async ({ page }) => {
    await page.goto('/ko');
    await page.locator('[data-slot=mobile-menu-static] summary').click();
    await expect(page.locator('[data-slot=mobile-menu-static] nav')).toBeVisible();
    await page.locator('[data-slot=mobile-menu-static] summary').click();
    const question = page.locator('[data-slot=faq-item]').first();
    await question.locator('summary').click();
    await expect(question.locator('p')).toBeVisible();
  });

  test('패치노트를 종류별로 고르고 지난 달을 펼친다', async ({ page }) => {
    await page.goto('/ko/patch-notes');
    await page.getByRole('radio', { name: '수정' }).check();
    await expect(page.locator('[data-category=features]:visible')).toHaveCount(0);
    await page.getByRole('radio', { name: '전체' }).check();
    const month = page.locator('[data-slot=archive-month]').nth(1);
    await month.locator('summary').first().click();
    await expect(month.locator('[data-update-id]').first()).toBeVisible();
  });

  test('약관을 읽고 같은 문서의 다른 언어로 간다', async ({ page }) => {
    await page.goto('/ko/privacy');
    await expect(page.locator('main table').first()).toBeVisible();
    await page.getByRole('link', { name: 'English', exact: true }).click();
    await expect(page).toHaveURL(/\/en\/privacy$/);
  });
});
