import { expect } from '@playwright/test';

import { collectErrors, test } from './support/visitor';

for (const colorScheme of ['light', 'dark'] as const) {
  test(`기기가 ${colorScheme} 모드일 때 브라우저 테마와 머리글의 배경색이 같다`, async ({
    page,
  }) => {
    // Given
    await page.emulateMedia({ colorScheme });
    await page.goto('/ko');

    // When
    const themeColor = await page.evaluate(() => {
      const colors = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
      const theme = [...colors].find(({ media }) => matchMedia(media).matches);
      if (!theme) throw new Error('기기 모드와 일치하는 theme-color가 없습니다.');
      const swatch = document.createElement('span');
      swatch.style.color = theme.content;
      return swatch.style.color;
    });

    // Then
    expect(themeColor).not.toBe('');
    await expect(page.locator('[data-slot="site-header"]')).toHaveCSS(
      'background-color',
      themeColor,
    );
  });
}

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
