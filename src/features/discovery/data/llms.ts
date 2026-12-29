import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { FeatureGuidePolicy } from '@/features/feature-guides/domains/feature-guide.model';
import { PlanComparisonPolicy } from '@/features/feature-guides/domains/plan-comparison.model';
import { legalDocumentIds, legalDocuments } from '@/features/legal/data/legal-documents';
import { latestRelease } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { type Locale, locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { discoveryMessages } from '@/i18n/messages/discovery';
import { aiDataUse } from '@/i18n/messages/home';
import { localizedPath, type IndexablePath } from '@/lib/public-routes';
import {
  brandNames,
  getStoreLinks,
  INSTAGRAM_URL,
  LINK_HUB_URL,
  SITE_URL,
  YOUTUBE_URL,
} from '@/lib/seo';

/** https://llmstxt.org 형식: 제목, 요약, 제목 없는 본문(한눈에 보는 사실), H2마다 링크 목록 */
export function getLlmsText() {
  const ko = getMessages('ko');
  const en = getMessages('en');
  const { ko: koLabels, en: enLabels } = discoveryMessages;
  const body = [
    `# ${brandNames.ko} (${brandNames.en})`,
    `> ${ko.meta.description}\n>\n> ${en.meta.description}`,
    ...locales.map(formatFacts),
    [
      `- ${koLabels.version} / ${enLabels.version}: ${latestRelease.version} (${latestRelease.date})`,
      `- YouTube: ${YOUTUBE_URL}`,
      `- Instagram: ${INSTAGRAM_URL}`,
      `- ${koLabels.links} / ${enLabels.links}: ${LINK_HUB_URL}`,
      `- ${koLabels.contact} / ${enLabels.contact}: ${ko.footer.inquiryValue}`,
    ].join('\n'),
    ...locales.map(formatPageLinks),
  ].join('\n\n');
  return `${body.replaceAll('\u00a0', ' ')}\n`;
}

/** 한도는 무료와 프리미엄 가이드의 비교 표에서 가져와 숫자를 한 곳에서만 고친다. */
function formatFacts(locale: Locale) {
  const { featureGuides: guideLabels, footer, home } = getMessages(locale);
  const fact = discoveryMessages[locale];
  const { comparison } = guideLabels.guides.premium;
  const guideNames = featureGuides.map(({ slug }) => guideLabels.guides[slug].label);
  const platforms = Object.values(home.devices.items).map(
    ({ name, requirement }) => `${name} (${requirement})`,
  );
  return [
    `**${fact.title}**`,
    [
      `- ${fact.app}: ${home.hero.description}`,
      `- ${fact.features}: ${guideNames.join(', ')}`,
      `- ${fact.free}: ${PlanComparisonPolicy.limits(comparison, 'free').join(' / ')}`,
      `- ${fact.premium}: ${PlanComparisonPolicy.limits(comparison, 'premium').join(' / ')}`,
      `- ${fact.devices}: ${platforms.join(', ')}`,
      `- ${fact.languages}: ${fact.languageList}`,
      `- ${fact.maker}: ${footer.companyValue}`,
      `- ${fact.data}: ${aiDataUse[locale]}`,
    ].join('\n'),
  ].join('\n\n');
}

function formatPageLinks(locale: Locale) {
  const {
    compare,
    featureGuides: guideLabels,
    featureHub,
    legal,
    meta,
    patchNotes,
  } = getMessages(locale);
  const { language, pages, policies } = discoveryMessages[locale];
  const { appStore, googlePlay } = getStoreLinks(locale);
  const link = (path: IndexablePath, title: string, description: string) =>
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
    ...FeatureGuidePolicy.groups(featureGuides).map(({ id, guides }) =>
      section(
        featureHub.groups[id].title,
        guides.map(({ path, slug }) => {
          const guide = guideLabels.guides[slug];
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
