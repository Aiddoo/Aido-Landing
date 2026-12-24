import { expect } from '@playwright/test';

import { collectErrors, test } from './support/visitor';

test('화면 모드는 기기 설정을 따르다가 고른 값으로 바뀌고 다시 방문해도 남는다', async ({
  page,
}) => {
  const errors = collectErrors(page);
  const html = page.locator('html');
  const readBackground = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/ko');
  await expect(html).toHaveClass(/\bdark\b/);
  const darkBackground = await readBackground();

  await page.getByRole('button', { name: '화면 모드 바꾸기' }).click();
  await page.getByRole('menuitemradio', { name: '밝게' }).click();
  await expect(html).not.toHaveClass(/\bdark\b/);
  expect(await readBackground()).not.toBe(darkBackground);

  await page.reload();
  await expect(html).not.toHaveClass(/\bdark\b/);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: '메뉴 열기' }).click();
  await page.getByRole('dialog').getByRole('button', { name: '화면 모드 바꾸기' }).click();
  await page.getByRole('menuitemradio', { name: '기기 설정대로' }).click();
  await expect(html).toHaveClass(/\bdark\b/);
  expect(errors).toEqual([]);
});
