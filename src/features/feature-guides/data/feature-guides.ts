import type { GuideScreenKey } from './guide-screens';

const featureGroupIds = ['plan', 'voice', 'friends', 'daily', 'me'] as const;
export type FeatureGroupId = (typeof featureGroupIds)[number];

// Keep routes, screenshots and real editorial dates shared by SSG and the sitemap.
// Update updatedAt only when the corresponding guide's content changes.
// screens는 화면에 보이는 순서이고, 문구의 screens 설명(alt·caption)과 같은 순서다.
// wideScreens는 펼친 iPhone Duo와 iPad 화면이고, 문구의 wideScreens와 같은 순서다.
export const featureGuides = [
  {
    slug: 'todo-calendar',
    path: '/features/todo-calendar',
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['todo-home', 'calendar-year'],
    wideScreens: ['todo-ipad', 'todo-duo'],
  },
  {
    slug: 'recurring-todo',
    path: '/features/recurring-todo',
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['speak-review', 'todo-home'],
  },
  {
    slug: 'widgets',
    path: '/features/widgets',
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['widget-home', 'widget-calendar', 'widget-today', 'widget-year'],
  },
  {
    slug: 'ai-todo',
    path: '/features/ai-todo',
    group: 'voice',
    updatedAt: '2026-12-28',
    screens: ['speak-listening', 'speak-review'],
  },
  {
    slug: 'voice-notes',
    path: '/features/voice-notes',
    group: 'voice',
    updatedAt: '2026-12-28',
    screens: ['recording-summary', 'recording-todos'],
  },
  {
    slug: 'shared-todo',
    path: '/features/shared-todo',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['friend-feed', 'comments-thread'],
    wideScreens: ['friend-duo'],
  },
  {
    slug: 'nudge',
    path: '/features/nudge',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['nudge-banner'],
  },
  {
    slug: 'comments',
    path: '/features/comments',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['comments-thread'],
    wideScreens: ['comments-duo'],
  },
  {
    slug: 'friend-invite',
    path: '/features/friend-invite',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['friend-feed'],
  },
  {
    slug: 'reminders',
    path: '/features/reminders',
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['todo-home'],
  },
  {
    slug: 'weather',
    path: '/features/weather',
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['weather-clear', 'weather-rain'],
    wideScreens: ['weather-duo', 'weather-ipad'],
  },
  {
    slug: 'ai-report',
    path: '/features/ai-report',
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['report-weekly', 'cat-badges'],
  },
  {
    slug: 'customize',
    path: '/features/customize',
    group: 'me',
    updatedAt: '2026-12-28',
    screens: ['cat-badges', 'widget-year'],
  },
  {
    slug: 'premium',
    path: '/features/premium',
    group: 'me',
    updatedAt: '2026-12-28',
    screens: ['recording-summary', 'report-weekly'],
  },
] as const satisfies ReadonlyArray<{
  slug: string;
  path: `/features/${string}`;
  group: FeatureGroupId;
  updatedAt: string;
  screens: readonly GuideScreenKey[];
  wideScreens?: readonly GuideScreenKey[];
}>;

export type FeatureGuide = (typeof featureGuides)[number];
export type FeatureGuideSlug = FeatureGuide['slug'];

const relatedGuideSlugs: {
  [Slug in FeatureGuideSlug]: Exclude<FeatureGuideSlug, Slug>[];
} = {
  'todo-calendar': ['widgets', 'recurring-todo', 'weather'],
  'recurring-todo': ['todo-calendar', 'ai-todo', 'reminders'],
  widgets: ['todo-calendar', 'reminders', 'customize'],
  'ai-todo': ['voice-notes', 'recurring-todo', 'todo-calendar'],
  'voice-notes': ['ai-todo', 'todo-calendar', 'premium'],
  'shared-todo': ['friend-invite', 'nudge', 'comments'],
  nudge: ['shared-todo', 'comments', 'reminders'],
  comments: ['shared-todo', 'nudge', 'friend-invite'],
  'friend-invite': ['shared-todo', 'nudge', 'premium'],
  reminders: ['weather', 'widgets', 'recurring-todo'],
  weather: ['todo-calendar', 'reminders', 'widgets'],
  'ai-report': ['recurring-todo', 'customize', 'premium'],
  customize: ['widgets', 'todo-calendar', 'premium'],
  premium: ['ai-todo', 'voice-notes', 'ai-report'],
};

export function getRelatedGuides(slug: FeatureGuideSlug) {
  return relatedGuideSlugs[slug].map((relatedSlug) => getFeatureGuide(relatedSlug));
}

export function getFeatureGuide(slug: FeatureGuideSlug): FeatureGuide;
export function getFeatureGuide(slug: string): FeatureGuide | undefined;
export function getFeatureGuide(slug: string) {
  return featureGuides.find((guide) => guide.slug === slug);
}

export const premiumOnlyGuides: ReadonlySet<FeatureGuideSlug> = new Set([
  'ai-report',
] satisfies FeatureGuideSlug[]);

export function getFeatureGroups() {
  return featureGroupIds.map((id) => ({
    id,
    guides: featureGuides.filter((guide) => guide.group === id),
  }));
}

export const featuresHubUpdatedAt: string =
  featureGuides
    .map((guide) => guide.updatedAt)
    .toSorted()
    .at(-1) ?? '';
