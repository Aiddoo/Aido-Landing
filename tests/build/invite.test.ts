import { glob } from 'node:fs/promises';

import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import * as z from 'zod';

import { shareImageFiles, shareImageSize } from '@/features/invite/data/share-images';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { SITE_URL } from '@/lib/seo';

import { missingTexts, readBuild, readBuildJson, readPage } from './support';

const prerender = z
  .object({
    routes: z.record(z.string(), z.unknown()),
    dynamicRoutes: z.record(z.string(), z.unknown()),
  })
  .parse(await readBuildJson('prerender-manifest.json'));

describe('친구 초대', () => {
  it('초대 코드 화면은 요청마다 그리고 저장하지 않는다', async () => {
    const routes = z
      .record(z.string(), z.string())
      .parse(await readBuildJson('server/app-paths-manifest.json'));
    expect(Object.keys(routes)).toContainEqual(
      expect.stringMatching(/\/invite\/\[inviteCode\]\/page$/),
    );
    expect(Object.keys(prerender.dynamicRoutes)).not.toContain('/[locale]/invite/[inviteCode]');
    expect(
      Object.keys(prerender.routes).filter((route) => /^\/(ko|en)\/invite\/./.test(route)),
    ).toEqual([]);
  });

  it.each(locales)('%s 잘못된 링크 화면은 미리 만들고 색인하지 않는다', async (locale) => {
    // Given
    const page = await readPage(locale, '/invite');

    // Then
    expect(prerender.routes[`/${locale}/invite`]).toMatchObject({
      initialRevalidateSeconds: false,
      compute: 'static',
    });
    expect(page.document.querySelectorAll('h1')).toHaveLength(1);
    expect(missingTexts(page, [getMessages(locale).invite.errors.invalidCode.title])).toEqual([]);
    expect(page.meta('robots')).toMatch(/noindex/);
    expect(page.link('[rel="canonical"]')).toBe('');
    expect(page.link('[hreflang]')).toBe('');
    expect(page.link('[rel="describedby"]')).toBe('');
    expect(page.link('[type="application/rss+xml"]')).toBe('');
    for (const name of ['og:image', 'twitter:image'])
      expect(page.meta(name)).toBe(`${SITE_URL}/images/${shareImageFiles[locale]}`);
  });

  it.each(locales)('%s 카카오톡 초대 이미지는 앱이 알리는 크기의 PNG다', async (locale) => {
    const image = await sharp(`.next/server/app/images/${shareImageFiles[locale]}.body`).metadata();
    expect(image).toMatchObject({ format: 'png', ...shareImageSize });
  });

  it('TanStack Query는 초대 화면에서만 내려받는다', async () => {
    // Given
    const chunks: string[] = [];
    for await (const file of glob('.next/static/chunks/**/*.js'))
      if ((await readBuild(file.replace('.next/', ''))).includes('No QueryClient set'))
        chunks.push(file.replace('.next', '/_next'));

    // When
    const leaks: string[] = [];
    for await (const file of glob('.next/server/app/{ko,en}{,/**/*}.html')) {
      const html = await readBuild(file.replace('.next/', ''));
      if (!file.endsWith('/invite.html') && chunks.some((chunk) => html.includes(chunk)))
        leaks.push(file);
    }

    // Then
    expect(chunks).not.toHaveLength(0);
    expect(leaks).toEqual([]);
  });
});
