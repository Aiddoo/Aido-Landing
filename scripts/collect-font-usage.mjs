// Records which characters each page renders in each web font face, so generate-fonts.py can
// split every face into unicode-range slices that a page downloads only when it renders them.
// Needs a running production build that answers the sample invite codes. See public/fonts/README.md.
import { readFile, writeFile } from 'node:fs/promises';

import { chromium } from '@playwright/test';

import { featureGuides } from '../src/features/feature-guides/data/feature-guides.ts';
import { releaseHighlightPaths } from '../src/features/updates/data/release-highlight-paths.ts';

const origin = process.env.FONT_USAGE_ORIGIN ?? 'http://localhost:3217';
const inputs = JSON.parse(
  await readFile('src/components/fonts/data/font-subset-inputs.json', 'utf8'),
);
const paths = [
  '',
  '/features',
  '/compare',
  '/invite',
  // 정상·새로 만든 링크·없는 코드·장애 화면은 tests/browser/support/mock-invite-api.ts가 답한다.
  ...['BCD234', 'CHNGD2', 'NTFND2', 'DWN555'].map((code) => `/invite/${code}`),
  ...featureGuides.map((guide) => guide.path),
  '/patch-notes',
  ...releaseHighlightPaths,
  '/terms',
  '/privacy',
  '/account-deletion',
];

const browser = await chromium.launch();
const pages = {};
for (const scheme of ['light', 'dark']) {
  for (const locale of ['ko', 'en']) {
    for (const path of paths) {
      const page = await browser.newPage({ colorScheme: scheme });
      await page.route('https://www.googletagmanager.com/**', (route) =>
        route.fulfill({ contentType: 'application/javascript', body: '' }),
      );
      await page.goto(`${origin}/${locale}${path}`, { waitUntil: 'load' });
      // load 이후에 붙는 동의 카드까지 포함해야 같은 빌드에서 같은 글자가 수집된다.
      await page.locator(`[role="region"] a[href="/${locale}/privacy"]`).first().waitFor();
      const faces = await page.evaluate(
        (families) => {
          const used = {};
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const element = node.parentElement;
            if (!element || element.closest('script, style, noscript, template')) continue;
            const style = getComputedStyle(element);
            const family = style.fontFamily
              .split(',')[0]
              .replaceAll('"', '')
              .replace(/ Latin$/, '')
              .trim();
            if (!families.includes(family)) continue;
            const key = `${family}|${style.fontWeight}`;
            used[key] = (used[key] ?? '') + node.data;
          }
          return used;
        },
        inputs.families.map((family) => family.family),
      );
      const route = `/${locale}${path}`;
      pages[route] ??= {};
      for (const [key, text] of Object.entries(faces)) {
        const characters = new Set([...(pages[route][key] ?? ''), ...text]);
        pages[route][key] = [...characters]
          .filter((character) => character >= ' ')
          .sort()
          .join('');
      }
      await page.close();
    }
  }
}
await browser.close();
await writeFile(
  'src/components/fonts/data/font-usage.json',
  `${JSON.stringify({ pages }, null, 2)}\n`,
);
console.log(`font-usage.json: ${Object.keys(pages).length} pages`);
