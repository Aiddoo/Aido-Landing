import type { GuideScreenKey } from '@/features/feature-guides/data/guide-screens';
import type { Localized } from '@/i18n/config';

import type { releaseHighlightPaths } from '../data/release-highlight-paths';
import type { ReleaseScreenKey } from '../data/release-screens';
import type { ReleaseNote, UpdateNote } from './update.model';

type LocalizedText = Localized<string>;

export type HighlightScreen = {
  key: ReleaseScreenKey;
  alt: LocalizedText;
  caption: LocalizedText;
};

/** 이전 버전 화면(기능 가이드의 기존 캡처)과 새 화면을 나란히 보여 준다. */
export type HighlightComparison = {
  before: { key: GuideScreenKey; label: LocalizedText; alt: LocalizedText };
  after: { key: ReleaseScreenKey; label: LocalizedText; alt: LocalizedText };
};

export type HighlightIcon =
  | 'mic'
  | 'list-checks'
  | 'audio-lines'
  | 'notebook-pen'
  | 'repeat'
  | 'crown'
  | 'tablet'
  | 'sparkles'
  | 'chart'
  | 'gift'
  | 'bell'
  | 'wrench'
  | 'calendar'
  | 'tags'
  | 'sliders'
  | 'undo'
  | 'highlighter'
  | 'search'
  | 'clipboard'
  | 'palette'
  | 'calendar-days'
  | 'widgets'
  | 'cat'
  | 'friends'
  | 'weather';

export type HighlightSection = {
  /** 페이지 안 앵커. 공개 후 바꾸지 않는다. */
  id: string;
  icon: HighlightIcon;
  /** 목차에 쓰는 짧은 이름 */
  navLabel: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  points: Readonly<Localized<readonly string[]>>;
  screens: readonly HighlightScreen[];
  comparison?: HighlightComparison;
};

export type ReleaseHighlight = {
  version: string;
  slug: string;
  path: (typeof releaseHighlightPaths)[number];
  updatedAt: string;
  title: LocalizedText;
  metaTitle: LocalizedText;
  description: LocalizedText;
  sections: readonly HighlightSection[];
  plans: {
    navLabel: LocalizedText;
    title: LocalizedText;
    rows: readonly { label: LocalizedText; free: LocalizedText; premium: LocalizedText }[];
    note: LocalizedText;
    screen: HighlightScreen;
  };
};

const PREVIEW_SCREENS = 2;

export function findBySlug(highlights: readonly ReleaseHighlight[], slug: string) {
  return highlights.find((item) => item.slug === slug);
}

export function findByVersion(highlights: readonly ReleaseHighlight[], version: string) {
  return highlights.find((item) => item.version === version);
}

export function forUpdate(update: UpdateNote, highlights: readonly ReleaseHighlight[]) {
  return update.kind === 'app' ? findByVersion(highlights, update.version) : undefined;
}

export function releaseForHighlight(highlight: ReleaseHighlight, releases: readonly ReleaseNote[]) {
  return releases.find((release) => release.version === highlight.version);
}

export function neighbors(highlight: ReleaseHighlight, highlights: readonly ReleaseHighlight[]) {
  const index = highlights.findIndex((item) => item.version === highlight.version);
  if (index < 0) return { older: undefined, newer: undefined };
  return { older: highlights[index + 1], newer: highlights[index - 1] };
}

export function previewScreens(highlight: ReleaseHighlight) {
  return highlight.sections.flatMap(({ screens }) => screens.slice(0, 1)).slice(0, PREVIEW_SCREENS);
}

export const ReleaseHighlightPolicy = {
  findBySlug,
  findByVersion,
  forUpdate,
  release: releaseForHighlight,
  neighbors,
  previewScreens,
};
