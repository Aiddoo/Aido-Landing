import { expect } from '@playwright/test';

import { locales } from '@/i18n/config';
import { localizedPath, publicPaths } from '@/lib/public-routes';

import { test } from './support/visitor';

/** 자주 쓰는 폭과 레이아웃이 바뀌는 경계 양쪽 */
const WIDTHS = [320, 360, 390, 639, 640, 767, 768, 1023, 1024, 1279, 1280, 1440];

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const locale of locales) {
  for (const path of publicPaths) {
    const url = localizedPath(locale, path);
    test(`${url}은 모든 폭에서 화면 밖으로 넘치지 않는다`, async ({ page }) => {
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        const { clientWidth, scrollWidth, brandRight, actionsLeft, actionsRight } =
          await page.evaluate(() => {
            const rectOf = (selector: string) =>
              document.querySelector(selector)?.getBoundingClientRect();
            const actions = rectOf('[data-slot=site-header-actions]');
            return {
              clientWidth: document.documentElement.clientWidth,
              scrollWidth: document.documentElement.scrollWidth,
              brandRight: rectOf('[data-slot=site-brand]')?.right ?? 0,
              actionsLeft: actions?.left ?? 0,
              actionsRight: actions?.right ?? 0,
            };
          });
        expect(scrollWidth, `${width}px 가로 넘침`).toBeLessThanOrEqual(clientWidth);
        expect(brandRight, `${width}px 머리글 겹침`).toBeLessThanOrEqual(actionsLeft);
        expect(actionsRight, `${width}px 머리글 잘림`).toBeLessThanOrEqual(clientWidth);
      }
    });
  }

  test(`/${locale} 첫 화면의 제목·설명·내려받기 버튼은 왼쪽 끝이 같다`, async ({ page }) => {
    await page.goto(`/${locale}`);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const title = await page.locator('h1').boundingBox();
      const downloads = page.locator('main [data-slot=store-buttons]').first();
      const buttons = await downloads.boundingBox();
      expect(title?.x, `${width}px`).toBeCloseTo(buttons?.x ?? -1, 0);
      await expect(downloads.getByRole('link')).toHaveCount(2);
    }
  });
}
