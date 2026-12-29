import { latestContentDate } from '../../../lib/content-date.ts';
import { featureGuidePath, type FeatureGuideSlug } from './feature-guide-routes.ts';
import type { GuideScreenKey } from './guide-screens';

export const featureGroupIds = ['plan', 'voice', 'friends', 'daily', 'me'] as const;

const guideDetails = [
  {
    slug: 'todo-calendar',
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['todo-home', 'calendar-year'],
    wideScreens: ['todo-ipad', 'todo-duo'],
  },
  {
    slug: 'recurring-todo',
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['speak-review', 'todo-home'],
  },
  {
    slug: 'widgets',
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['widget-home', 'widget-calendar', 'widget-today', 'widget-year'],
  },
  {
    slug: 'ai-todo',
    group: 'voice',
    updatedAt: '2026-12-28',
    screens: ['speak-listening', 'speak-review'],
  },
  {
    slug: 'voice-notes',
    group: 'voice',
    updatedAt: '2026-12-28',
    screens: ['recording-summary', 'recording-todos'],
  },
  {
    slug: 'shared-todo',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['friend-feed', 'comments-thread'],
    wideScreens: ['friend-duo'],
  },
  {
    slug: 'nudge',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['nudge-banner'],
  },
  {
    slug: 'comments',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['comments-thread'],
    wideScreens: ['comments-duo'],
  },
  {
    slug: 'friend-invite',
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['friend-feed'],
  },
  {
    slug: 'reminders',
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['todo-home'],
  },
  {
    slug: 'weather',
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['weather-clear', 'weather-rain'],
    wideScreens: ['weather-duo', 'weather-ipad'],
  },
  {
    slug: 'ai-report',
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['report-weekly', 'cat-badges'],
  },
  {
    slug: 'customize',
    group: 'me',
    updatedAt: '2026-12-28',
    screens: ['cat-badges', 'widget-year'],
  },
  {
    slug: 'premium',
    group: 'me',
    updatedAt: '2026-12-28',
    screens: ['recording-summary', 'report-weekly'],
  },
] as const satisfies ReadonlyArray<{
  slug: FeatureGuideSlug;
  group: (typeof featureGroupIds)[number];
  updatedAt: string;
  screens: readonly [GuideScreenKey, ...GuideScreenKey[]];
  wideScreens?: readonly GuideScreenKey[];
}>;

export const featureGuides = guideDetails.map((guide) => ({
  ...guide,
  path: featureGuidePath(guide.slug),
}));

const SERVICE_CONTENT_UPDATED_AT = '2026-12-28';
export const featuresHubUpdatedAt = latestContentDate([
  SERVICE_CONTENT_UPDATED_AT,
  ...featureGuides.map(({ updatedAt }) => updatedAt),
]);
