import { glob, readdir, readFile } from 'node:fs/promises';

import { describe, expect, it } from 'vitest';
import * as z from 'zod';

import { englishDisplayFont, koreanDisplayFont } from '@/components/fonts/font-assets';
import { screenImages } from '@/components/media/data/screen-images';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath, type PublicPath } from '@/lib/public-routes';
import { getDownloadLinks, IS_PREVIEW, languageAlternates, SITE_URL } from '@/lib/seo';

import { indexedPaths, readBuild, readBuildJson, readPage } from './support';

const prerender = z
  .object({
    routes: z.record(
      z.string(),
      z.object({ initialRevalidateSeconds: z.unknown(), compute: z.string().optional() }),
    ),
    dynamicRoutes: z.record(z.string(), z.object({ fallback: z.unknown() })),
  })
  .parse(await readBuildJson('prerender-manifest.json'));

const pages = await Promise.all(
  locales.flatMap((locale) =>
    indexedPaths.map(async (path) => ({
      locale,
      path,
      route: localizedPath(locale, path),
      page: await readPage(locale, path),
    })),
  ),
);

/** 자기 공유 이미지를 따로 그리지 않는 페이지 */
const sharesHomeImage: ReadonlySet<PublicPath> = new Set([
  '',
  '/terms',
  '/privacy',
  '/account-deletion',
]);

describe('렌더링 방식', () => {
  it('공개 페이지를 모두 빌드할 때 만들고 다시 만들지 않는다', () => {
    expect(pages).toHaveLength(50);
    for (const { route } of pages)
      expect(prerender.routes[route], route).toEqual({
        initialRevalidateSeconds: false,
        compute: 'static',
      });
  });

  it.each(['/[locale]', '/[locale]/features/[slug]', '/[locale]/patch-notes/[slug]'])(
    '%s에 없는 주소는 만들지 않고 404로 답한다',
    (route) => {
      expect(prerender.dynamicRoutes[route]?.fallback).toBe(false);
    },
  );

  it('글꼴 CSS를 사이트 스타일시트에 묶는다', async () => {
    const files = await readdir('.next/static/css');
    const styles = await Promise.all(files.map((file) => readBuild(`static/css/${file}`)));
    expect(styles.some((css) => css.includes(koreanDisplayFont))).toBe(true);
  });

  it('앱 화면 목록과 패치노트 본문을 브라우저 JavaScript에 싣지 않는다', async () => {
    // Given
    const serverOnlyTexts = [
      ...Object.keys(screenImages),
      ...releaseHighlights.map(({ metaTitle }) => metaTitle.ko),
    ];

    // When
    const files = await Array.fromAsync(glob('.next/static/chunks/**/*.js'));
    const leaks = await Promise.all(
      files.map(async (file) => {
        const script = await readFile(file, 'utf8');
        return serverOnlyTexts.some((text) => script.includes(text)) ? [file] : [];
      }),
    );

    // Then
    expect(files).not.toHaveLength(0);
    expect(leaks.flat()).toEqual([]);
  });
});

describe.each(pages)('$route', ({ locale, path, route, page }) => {
  it('제목이 하나이고 문서 언어를 밝힌다', () => {
    expect(page.document.documentElement.getAttribute('lang')).toBe(locale);
    expect(page.document.querySelectorAll('h1')).toHaveLength(1);
    expect(page.document.title).not.toBe('');
    expect(page.meta('description').length).toBeGreaterThan(20);
  });

  it('대표 주소와 언어별 주소를 알린다', () => {
    expect(page.link('[rel="canonical"]')).toBe(`${SITE_URL}${route}`);
    for (const [language, url] of Object.entries(languageAlternates(path)))
      expect(page.link(`[hreflang="${language}"]`)).toBe(url);
    expect(page.meta('robots')).toMatch(IS_PREVIEW ? /noindex/ : /^index/);
    expect(page.meta('googlebot')).toMatch(/max-image-preview:large/);
  });

  it('모든 다운로드 버튼이 본문 언어로 아이두 스토어를 연다', () => {
    // Given
    const { appStore, googlePlay } = getDownloadLinks(locale);

    // When
    const groups = page.document.querySelectorAll('[data-slot="store-buttons"]');

    // Then
    expect(groups).toHaveLength(path === '' ? 2 : 1);
    for (const group of groups) {
      const links = [...group.querySelectorAll('a')].map((link) => link.getAttribute('href'));
      expect(links).toEqual(expect.arrayContaining([appStore, googlePlay]));
    }
  });

  it('공유 카드에 쓸 제목·설명·이미지가 있다', () => {
    // Given
    const image = new URL(page.meta('og:image'));

    // Then
    expect(page.meta('og:url')).toBe(`${SITE_URL}${route}`);
    expect(image.origin).toBe(SITE_URL);
    expect(image.pathname).toMatch(
      sharesHomeImage.has(path)
        ? new RegExp(`^/${locale}/opengraph-image$`)
        : new RegExp(`^${route}/opengraph-image-\\w+$`),
    );
    expect(prerender.routes[image.pathname], '빌드할 때 그린 이미지').toBeDefined();
    expect([page.meta('og:image:width'), page.meta('og:image:height')]).toEqual(['1200', '630']);
    expect(page.meta('twitter:image')).toBe(page.meta('og:image'));
    expect(page.meta('twitter:card')).toBe('summary_large_image');
    for (const name of ['og:title', 'og:description', 'og:image:alt', 'og:locale:alternate'])
      expect(page.meta(name), name).not.toBe('');
  });

  it('회사·사이트·현재 위치를 구조화 데이터로 알린다', () => {
    expect(page.jsonLd).toContainEqual(
      expect.objectContaining({
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: getMessages(locale).footer.companyValue,
      }),
    );
    expect(page.jsonLd).toContainEqual(
      expect.objectContaining({ '@type': 'WebSite', url: SITE_URL }),
    );
    if (path === '') return;
    const breadcrumb = page.jsonLd.find((data) => data['@type'] === 'BreadcrumbList');
    expect(breadcrumb?.itemListElement).toEqual(
      expect.arrayContaining([expect.objectContaining({ item: `${SITE_URL}${route}` })]),
    );
  });

  it('이 언어의 제목 글꼴 하나만 미리 받는다', () => {
    const fonts = [...page.document.querySelectorAll('link[rel="preload"][as="font"]')];
    expect(fonts.map((link) => link.getAttribute('href'))).toEqual([
      locale === 'ko' ? koreanDisplayFont : englishDisplayFont,
    ]);
    expect(fonts.every((link) => link.hasAttribute('crossorigin'))).toBe(true);
  });

  it('이미지는 저장소에 있는 크기별 파일이고 자리를 미리 잡는다', () => {
    const broken = [...page.document.querySelectorAll('img')].filter((image) => {
      const isSized = image.hasAttribute('width') && image.hasAttribute('height');
      const fillsBox = /position:\s*absolute/.test(image.getAttribute('style') ?? '');
      return !(
        image.getAttribute('src')?.startsWith('/responsive/') &&
        image.hasAttribute('srcset') &&
        image.hasAttribute('alt') &&
        (isSized || fillsBox)
      );
    });
    expect(broken.map((image) => image.outerHTML)).toEqual([]);
  });
});
