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

  it.each(locales)('%s 초대 카드의 대체 문구는 공개된 그림의 문구와 같다', async (locale) => {
    // Given
    const { shareImage } = getMessages(locale).invite;
    const page = await readPage(locale, '/invite');

    // When
    const alt = page.meta('og:image:alt');

    // Then
    expect(alt).toContain(shareImage.title.replaceAll('\n', ' '));
    expect(alt).toContain(shareImage.description);
    expect(page.meta('twitter:image:alt')).toBe(alt);
  });

  it.each(locales)('%s 카카오톡 초대 이미지는 앱이 알리는 크기의 PNG다', async (locale) => {
    const image = await sharp(`.next/server/app/images/${shareImageFiles[locale]}.body`).metadata();
    expect(image).toMatchObject({ format: 'png', ...shareImageSize });
  });

  it('초대 조회 주소가 브라우저 JavaScript에 포함되지 않는다', async () => {
    // Given
    const chunks = await Array.fromAsync(glob('.next/static/chunks/**/*.js'));

    // When
    const leaks: string[] = [];
    for (const file of chunks) {
      const script = await readBuild(file.replace('.next/', ''));
      if (script.includes('/v1/invites/')) leaks.push(file);
    }

    // Then
    expect(chunks.length).toBeGreaterThan(0);
    expect(leaks).toEqual([]);
  });
});
