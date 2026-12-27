import type { GuideScreenKey } from '@/features/feature-guides/data/guide-screens';
import type { Localized } from '@/i18n/config';

import type { releaseHighlightPaths } from '../data/release-highlight-paths';
import type { ReleaseScreenKey } from '../data/release-screens';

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

export type ReleaseHighlightContent = {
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

export const ReleaseHighlightPolicy = { previewScreens, neighbors };

/** 최신순으로 정리한 소개 글 사이를 이동한다. 소개 글이 없는 패치 버전은 건너뛴다. */
function neighbors(highlights: readonly ReleaseHighlightContent[], version: string) {
  const index = highlights.findIndex((highlight) => highlight.version === version);
  if (index < 0) {
    return { older: undefined, newer: undefined };
  }

  return { older: highlights[index + 1], newer: highlights[index - 1] };
}

/** 패치노트 목록에 미리 보여 줄 화면. 앞선 소식부터 첫 화면을 하나씩 고른다. */
function previewScreens(sections: readonly HighlightSection[]) {
  return sections.flatMap((section) => section.screens.slice(0, 1)).slice(0, PREVIEW_SCREENS);
}
