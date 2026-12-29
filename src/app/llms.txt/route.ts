import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { FeatureGuidePolicy } from '@/features/feature-guides/domains/feature-guide.model';
import { PlanComparisonPolicy } from '@/features/feature-guides/domains/plan-comparison.model';
import { legalDocumentIds, legalDocuments } from '@/features/legal/data/legal-documents';
import { latestRelease } from '@/features/updates/data/patch-notes';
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

type Facts = Record<
  'title' | 'app' | 'features' | 'free' | 'premium' | 'devices' | 'languages' | 'maker' | 'data',
  string
> & { featureList: string; languageList: string; dataUse: string };

const facts: Localized<Facts> = {
  ko: {
    title: '한눈에 보는 사실',
    app: '하는 일',
    features: '핵심 기능',
    featureList:
      '말로 할 일 만들기(AI), 글로 쓴 날짜·시간·반복 채우기, 회의·수업 녹음 정리, 반복 할 일과 하위 할 일, 주간·월간·연간 달력, 위젯 세 종류, 친구에게 공개·콕 찌르기·댓글·답글·하트, 날씨 알림, AI 주간·월간 리포트',
    free: '무료 한도',
    premium: '프리미엄 한도',
    devices: '지원 기기',
    languages: '앱 언어',
    languageList: '한국어, 영어',
    maker: '만든 곳',
    data: '데이터와 AI',
    dataUse:
      'AI 기능에 동의했을 때만 입력하거나 말한 글을 Anthropic·Google·OpenAI로 보내 처리해요. 녹음 파일은 아이두 서버로 보내지 않아요.',
  },
  en: {
    title: 'Facts at a glance',
    app: 'What it does',
    features: 'Key features',
    featureList:
      'to-dos by voice (AI), dates, times and repeats filled in from typed text, meeting and class recording summaries, recurring to-dos and subtasks, weekly, monthly and yearly calendars, three widgets, sharing with friends, nudges, comments, replies and hearts, weather alerts, AI weekly and monthly reports',
    free: 'Free limits',
    premium: 'Premium limits',
    devices: 'Devices',
    languages: 'App languages',
    languageList: 'English, Korean',
    maker: 'Made by',
    data: 'Data and AI',
    dataUse:
      'Only if you agree to AI features, the text you type or say is sent to Anthropic, Google and OpenAI for processing. Recordings are never sent to Aido’s servers.',
  },
};

/** https://llmstxt.org 형식: 제목, 요약, 제목 없는 본문(한눈에 보는 사실), H2마다 링크 목록 */
export function GET() {
  const ko = getMessages('ko');
  const en = getMessages('en');
  const body = [
    '# 아이두 (Aido)',
    `> ${ko.meta.description}\n>\n> ${en.meta.description}`,
    ...locales.map(factsIn),
    [
      `- 최신 앱 버전 / Latest app version: ${latestRelease.version} (${latestRelease.date})`,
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

/** 한도는 무료와 프리미엄 가이드의 비교 표에서 가져와 숫자를 한 곳에서만 고친다. */
function factsIn(locale: Locale) {
  const messages = getMessages(locale);
  const { featureGuides, footer, home } = messages;
  const fact = facts[locale];
  const { comparison } = featureGuides.guides.premium;
  return [
    `**${fact.title}**`,
    [
      `- ${fact.app}: ${home.hero.description}`,
      `- ${fact.features}: ${fact.featureList}`,
      `- ${fact.free}: ${PlanComparisonPolicy.limits(comparison, 'free').join(' / ')}`,
      `- ${fact.premium}: ${PlanComparisonPolicy.limits(comparison, 'premium').join(' / ')}`,
      `- ${fact.devices}: ${platforms(messages)}`,
      `- ${fact.languages}: ${fact.languageList}`,
      `- ${fact.maker}: ${footer.companyValue}`,
      `- ${fact.data}: ${fact.dataUse}`,
    ].join('\n'),
  ].join('\n\n');
}

function platforms({ home }: MessageCatalog) {
  return Object.values(home.devices.items)
    .map(({ name, requirement }) => `${name} (${requirement})`)
    .join(', ');
}

function pagesIn(locale: Locale) {
  const {
    compare,
    featureGuides: guideLabels,
    featureHub,
    legal,
    meta,
    patchNotes,
  } = getMessages(locale);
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
