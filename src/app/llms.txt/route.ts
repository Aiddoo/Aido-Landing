import { getFeatureGroups } from '@/features/feature-guides/data/feature-guides';
import { legalDocumentIds, legalDocuments } from '@/features/legal/data/legal-documents';
import { releaseNotes } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { type Locale, type Localized, locales } from '@/i18n/config';
import { getMessages, type MessageCatalog } from '@/i18n/messages';
import { localizedPath, type PublicPath } from '@/lib/public-routes';
import { getStoreLinks, INSTAGRAM_URL, LINK_HUB_URL, SITE_URL, YOUTUBE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const headings: Localized<{ language: string; pages: string; policies: string }> = {
  ko: { language: '한국어', pages: '주요 페이지', policies: '약관과 정책' },
  en: { language: 'English', pages: 'Main pages', policies: 'Policies' },
};

const [latest] = releaseNotes;

/** https://llmstxt.org 형식: 제목, 요약, 사실 목록, H2마다 링크 목록 */
export function GET() {
  const ko = getMessages('ko');
  const en = getMessages('en');
  const body = [
    '# 아이두 (Aido)',
    `> ${ko.meta.description}\n>\n> ${en.meta.description}`,
    [
      `- 지원 기기 / Platforms: ${platforms(ko)} / ${platforms(en)}`,
      `- 최신 앱 버전 / Latest app version: ${latest.version} (${latest.date})`,
      `- YouTube: ${YOUTUBE_URL}`,
      `- Instagram: ${INSTAGRAM_URL}`,
      `- 공식 링크 모음 / All official links: ${LINK_HUB_URL}`,
      `- 문의 / Contact: ${ko.footer.inquiryValue}`,
    ].join('\n'),
    ...locales.map(pagesIn),
  ].join('\n\n');
  return new Response(`${body.replaceAll('\u00a0', ' ')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

function platforms({ home }: MessageCatalog) {
  return Object.values(home.devices.items)
    .map(({ name, requirement }) => `${name} (${requirement})`)
    .join(', ');
}

function pagesIn(locale: Locale) {
  const { compare, featureGuides, featureHub, legal, meta, patchNotes } = getMessages(locale);
  const { language, pages, policies } = headings[locale];
  const { appStore, googlePlay } = getStoreLinks(locale);
  const link = (path: PublicPath, title: string, description: string) =>
    `- [${title}](${SITE_URL}${localizedPath(locale, path)}): ${description}`;
  const section = (title: string, links: string[]) =>
    [`## ${language}: ${title}`, links.join('\n')].join('\n\n');

  return [
    section(pages, [
      link('', meta.title, meta.description),
      `- [App Store](${appStore})`,
      `- [Google Play](${googlePlay})`,
      link('/features', featureHub.title, featureHub.description),
      link('/compare', compare.title, compare.description),
      link('/patch-notes', patchNotes.title, patchNotes.description),
    ]),
    ...getFeatureGroups().map(({ id, guides }) =>
      section(
        featureHub.groups[id].title,
        guides.map(({ path, slug }) => {
          const guide = featureGuides.guides[slug];
          return link(path, guide.title, guide.cardDescription);
        }),
      ),
    ),
    section(
      patchNotes.highlightsTitle,
      releaseHighlights.map(({ version, path, title, description }) =>
        link(path, `${version}: ${title[locale]}`, description[locale]),
      ),
    ),
    section(
      policies,
      legalDocumentIds.map((id) => {
        const { title, description } = legal.documents[id];
        return link(legalDocuments[id].path, title, description);
      }),
    ),
  ].join('\n\n');
}
