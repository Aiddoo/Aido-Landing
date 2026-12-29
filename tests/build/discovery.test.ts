import { readdir, readFile } from 'node:fs/promises';

import { describe, expect, it } from 'vitest';
import * as z from 'zod';

import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { homeUpdatedAt } from '@/features/landing/data/home';
import { latestRelease, patchNotesUpdatedAt } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { defaultLocale, locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import {
  ANDROID_APP_ID,
  APP_STORE_ID,
  getStoreLinks,
  IS_PREVIEW,
  languageAlternates,
  SITE_URL,
} from '@/lib/seo';

import { indexedPaths, readBuild, readBuildJson } from './support';

const appleAssociation = z.object({
  applinks: z.object({
    details: z.array(
      z.object({ appIDs: z.array(z.string()), components: z.array(z.object({ '/': z.string() })) }),
    ),
  }),
});
const assetLinks = z.array(
  z.object({
    relation: z.array(z.string()),
    target: z.object({
      package_name: z.string(),
      sha256_cert_fingerprints: z.array(z.string()).nonempty(),
    }),
  }),
);
const routesManifest = z.object({
  redirects: z.array(z.object({ source: z.string(), statusCode: z.number().optional() })),
});

const readPublicJson = async (file: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/${file}`, 'utf8'));

describe('검색 엔진과 AI가 읽는 파일', () => {
  it('robots.txt는 운영에서만 색인을 허용하고 사이트맵을 알린다', async () => {
    const robots = await readBuild('server/app/robots.txt.body');
    expect(robots).toMatch(IS_PREVIEW ? /^Disallow: \/$/m : /^Allow: \/$/m);
    expect(robots.includes('Disallow:')).toBe(IS_PREVIEW);
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it('사이트맵은 색인할 주소마다 수정일과 언어별 주소를 적는다', async () => {
    // Given
    const xml = await readBuild('server/app/sitemap.xml.body');
    const entries = xml.match(/<url>[\s\S]*?<\/url>/g) ?? [];

    // Then
    expect(entries).toHaveLength(indexedPaths.length * locales.length);
    expect(xml).not.toContain('/invite');
    for (const locale of locales)
      for (const path of indexedPaths) {
        const url = `<loc>${SITE_URL}${localizedPath(locale, path)}</loc>`;
        const entry = entries.find((item) => item.includes(url));
        expect(entry, url).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
        for (const [language, href] of Object.entries(languageAlternates(path)))
          expect(entry).toContain(`hreflang="${language}" href="${href}"`);
      }
  });

  it('llms.txt의 링크 목록은 한영 색인 주소와 공식 스토어를 한 번씩만 포함한다', async () => {
    // Given
    const llms = await readBuild('server/app/llms.txt.body');
    const expectedLinks = locales.flatMap((locale) => [
      ...indexedPaths.map((path) => SITE_URL + localizedPath(locale, path)),
      ...Object.values(getStoreLinks(locale)),
    ]);

    // When
    const links = Array.from(llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g), ([, url]) => url);

    // Then
    expect(llms).toMatch(/^# .+\n\n> /);
    expect(llms).not.toMatch(/\/invite\b|\/i\/|pcampaignid=|utm_/i);
    expect(links.toSorted()).toEqual(expectedLinks.toSorted());
    expect(llms).toContain(`${latestRelease.version} (${latestRelease.date})`);
  });

  it.each(locales)(
    'llms.txt의 %s AI 동의 안내와 요금제 한도는 공개 문구와 일치한다',
    async (locale) => {
      // Given
      const { faq, featureGuides } = getMessages(locale);
      const consent = faq.items.find(({ answer }) => answer.includes('OpenAI'));
      const { rows } = featureGuides.guides.premium.comparison;

      // When
      const llms = await readBuild('server/app/llms.txt.body');

      // Then
      expect(consent).toBeDefined();
      expect(llms).toContain(consent?.answer.replaceAll('\u00a0', ' '));
      for (const { feature, free, premium } of rows) {
        expect(llms).toContain(`${feature} ${free}`.replaceAll('\u00a0', ' '));
        expect(llms).toContain(`${feature} ${premium}`.replaceAll('\u00a0', ' '));
      }
    },
  );

  it.each(locales)(
    '%s RSS는 모든 가이드와 버전 소개를 중복 없이 최신 순으로 싣는다',
    async (locale) => {
      // Given
      const feed = await readBuild(`server/app/${locale}/feed.xml.body`);
      const pages = [...featureGuides, ...releaseHighlights];
      const latestDate = [
        homeUpdatedAt,
        patchNotesUpdatedAt,
        ...pages.map(({ updatedAt }) => updatedAt),
      ]
        .toSorted()
        .at(-1);

      // When
      const items = feed.match(/<item>[\s\S]*?<\/item>/g) ?? [];
      const links = items.map((item) => item.match(/<link>([^<]+)<\/link>/)?.[1]);
      const dates = items.map((item) =>
        Date.parse(item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] ?? ''),
      );

      // Then
      expect(feed).toMatch(/^<\?xml[^>]*\?>\s*<rss version="2\.0"/);
      expect(feed).toContain(
        `<lastBuildDate>${new Date(`${latestDate}T00:00:00+09:00`).toUTCString()}</lastBuildDate>`,
      );
      expect(feed).not.toMatch(/\/invite\b|\/i\//);
      expect(dates.every(Number.isFinite)).toBe(true);
      expect(dates).toEqual(dates.toSorted((a, b) => b - a));
      expect(new Set(links).size).toBe(items.length);
      for (const { path } of pages) expect(links).toContain(SITE_URL + localizedPath(locale, path));
      for (const [index, item] of items.entries())
        expect(item).toContain(`<guid isPermaLink="true">${links[index]}</guid>`);
    },
  );

  it('사이트 소유 확인 파일을 지우지 않는다', async () => {
    const files = (await readdir('public')).filter((file) => /^(google|naver).*\.html$/.test(file));
    expect(files).toHaveLength(2);
  });
});

describe('주소와 앱 연결', () => {
  it.each(['/:locale(ko|en)/services', '/services'])(
    '옛 주소 %s는 영구 이동한다',
    async (source) => {
      const { redirects } = routesManifest.parse(await readBuildJson('routes-manifest.json'));
      expect(redirects).toContainEqual(expect.objectContaining({ source, statusCode: 308 }));
    },
  );

  it('공용 매니페스트는 시작 페이지와 같은 언어로 두 스토어를 안내한다', async () => {
    // Given
    const { appStore, googlePlay } = getStoreLinks(defaultLocale);

    // When
    const manifest = await readBuildJson('server/app/site.webmanifest.body');

    // Then
    expect(manifest).toMatchObject({
      start_url: localizedPath(defaultLocale, ''),
      related_applications: expect.arrayContaining([
        { platform: 'play', id: ANDROID_APP_ID, url: googlePlay },
        { platform: 'itunes', id: APP_STORE_ID, url: appStore },
      ]),
    });
  });

  it('iOS 앱은 친구 초대 링크만 연다', async () => {
    const { applinks } = appleAssociation.parse(
      await readPublicJson('.well-known/apple-app-site-association'),
    );
    expect(applinks.details).toEqual([
      {
        appIDs: [expect.stringMatching(/^[A-Z0-9]{10}\.com\.aido\.mobile$/)],
        components: [expect.objectContaining({ '/': '/i/*' })],
      },
    ]);
  });

  it('Android 앱 링크에 Play 앱 서명 지문이 있다', async () => {
    const [link] = assetLinks.parse(await readPublicJson('.well-known/assetlinks.json'));
    expect(link?.relation).toEqual(['delegate_permission/common.handle_all_urls']);
    expect(link?.target.package_name).toBe(ANDROID_APP_ID);
    for (const fingerprint of link?.target.sha256_cert_fingerprints ?? [])
      expect(fingerprint).toMatch(/^[0-9A-F]{2}(?::[0-9A-F]{2}){31}$/);
  });
});
