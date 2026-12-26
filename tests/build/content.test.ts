import { describe, expect, it } from 'vitest';

import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import {
  patchNotesUpdatedAt,
  releaseNotes,
  reviewSubmissions,
  updateNotes,
} from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { UpdatePolicy } from '@/features/updates/domains/update.model';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import { APP_STORE_URL, PLAY_STORE_URL, SITE_URL } from '@/lib/seo';

import {
  type BuiltPage,
  collectLocalizedTexts,
  collectTexts,
  missingTexts,
  readPage,
} from './support';

const structured = (page: BuiltPage, type: string) =>
  page.jsonLd.find((data) => data['@type'] === type);

const visibleFaq = (page: BuiltPage) =>
  [...page.document.querySelectorAll('[data-slot="faq-item"]')].length;

const toQuestions = (items: readonly { question: string; answer: string }[]) =>
  items.map(({ question, answer }) =>
    expect.objectContaining({
      name: question,
      acceptedAnswer: expect.objectContaining({ text: answer }),
    }),
  );

describe.each(locales)('%s 본문', (locale) => {
  const messages = getMessages(locale);

  it('홈은 앱 정보와 자주 묻는 질문을 자바스크립트 없이 보여 준다', async () => {
    // Given
    const page = await readPage(locale, '');

    // When
    const app = structured(page, 'MobileApplication');
    const features = collectTexts(app?.featureList);

    // Then
    expect(app).toMatchObject({
      softwareVersion: releaseNotes[0].version,
      installUrl: [APP_STORE_URL, PLAY_STORE_URL],
      description: messages.home.hero.description,
    });
    expect(features.length).toBeGreaterThan(0);
    expect(missingTexts(page, features)).toEqual([]);
    expect(visibleFaq(page)).toBe(messages.faq.items.length);
    expect(missingTexts(page, collectTexts(messages.faq.items))).toEqual([]);
    expect(structured(page, 'FAQPage')?.mainEntity).toEqual(toQuestions(messages.faq.items));
    expect(page.links).toContain(localizedPath(locale, '/features'));
    expect(page.links).toContain(localizedPath(locale, '/patch-notes'));
  });

  it('기능 모아보기는 모든 가이드로 이어진다', async () => {
    const page = await readPage(locale, '/features');
    const guideLinks = [...page.document.querySelectorAll('main a[href]')];
    expect(guideLinks.map((link) => link.getAttribute('href'))).toEqual(
      expect.arrayContaining(featureGuides.map(({ path }) => localizedPath(locale, path))),
    );
    expect(structured(page, 'ItemList')?.itemListElement).toHaveLength(featureGuides.length);
  });

  it.each(featureGuides)('$path 가이드의 모든 문구가 HTML에 있다', async (guide) => {
    // Given
    const {
      label: _label,
      cardDescription: _card,
      ...content
    } = messages.featureGuides.guides[guide.slug];

    // When
    const page = await readPage(locale, guide.path);

    // Then
    expect(page.document.title).toBe(`${content.title} | Aido`);
    expect(page.meta('description')).toBe(content.summary);
    expect(missingTexts(page, collectTexts(content))).toEqual([]);
    expect(page.dates).toContain(guide.updatedAt);
    expect(structured(page, 'WebPage')).toMatchObject({ dateModified: guide.updatedAt });
    expect(structured(page, 'FAQPage')?.mainEntity).toEqual(toQuestions(content.faq));
    expect(page.links).toContain(APP_STORE_URL);
    expect(page.links.some((href) => href.startsWith(PLAY_STORE_URL))).toBe(true);
  });

  it.each(releaseHighlights)('$path 소개의 모든 문구가 HTML에 있다', async (highlight) => {
    // Given
    const { metaTitle, ...content } = highlight;
    const release = releaseNotes.find(({ version }) => version === highlight.version);

    // When
    const page = await readPage(locale, highlight.path);

    // Then
    expect(page.document.title).toBe(`${metaTitle[locale]} | Aido`);
    expect(page.meta('description')).toBe(highlight.description[locale]);
    expect(missingTexts(page, collectLocalizedTexts(content, locale))).toEqual([]);
    expect(page.dates).toContain(release?.date);
    expect(page.dates).toContain(highlight.updatedAt);
    expect(structured(page, 'WebPage')).toMatchObject({
      url: `${SITE_URL}${localizedPath(locale, highlight.path)}`,
      datePublished: release?.date,
      dateModified: highlight.updatedAt,
    });
    expect(page.links).toContain(localizedPath(locale, '/patch-notes'));
  });

  it('버전 소개 본문에서 앞뒤 소개 글로 바로 이동한다', async () => {
    // Given
    const paths = releaseHighlights.map(({ path }) => localizedPath(locale, path));

    for (const [index, highlight] of releaseHighlights.entries()) {
      // When
      const { document } = await readPage(locale, highlight.path);
      const links = [...document.querySelectorAll(`main nav a[href^="/${locale}/patch-notes/"]`)];

      // Then
      const neighbors = paths.filter((_, position) => Math.abs(position - index) === 1);
      expect(links.map((link) => link.getAttribute('href')).toSorted()).toEqual(
        neighbors.toSorted(),
      );
    }
  });

  describe('업데이트 기록', async () => {
    const page = await readPage(locale, '/patch-notes');

    it('접어 둔 달의 기록까지 HTML에 있다', () => {
      const updates = updateNotes.map(({ title, summary, categories }) => ({
        title,
        summary,
        categories,
      }));
      const texts = collectLocalizedTexts([updates, reviewSubmissions], locale);
      expect(missingTexts(page, [...texts, messages.patchNotes.noAppUpdateNeeded])).toEqual([]);
    });

    it('공유한 주소가 최신순 기록을 그대로 가리킨다', () => {
      const ids = [...page.document.querySelectorAll('[data-update-id]')].map(({ id }) => id);
      expect(ids).toEqual(updateNotes.map(({ id }) => id));
      expect(ids).toContain(UpdatePolicy.anchorId({ version: '1.11.0' }));
    });

    it('자세한 소개와 갱신일로 이어진다', () => {
      expect(page.links).toEqual(
        expect.arrayContaining(releaseHighlights.map(({ path }) => localizedPath(locale, path))),
      );
      expect(page.dates).toContain(patchNotesUpdatedAt);
      expect(structured(page, 'CollectionPage')).toMatchObject({
        dateModified: patchNotesUpdatedAt,
        description: page.meta('description'),
      });
    });
  });

  it('앱의 AI 동의 화면이 여는 국외 이전 조항 주소를 지킨다', async () => {
    const { document } = await readPage(locale, '/privacy');
    expect(document.querySelectorAll('#overseas-transfer')).toHaveLength(1);
  });
});
