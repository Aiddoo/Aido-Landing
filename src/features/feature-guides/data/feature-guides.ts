import { latestContentDate } from '../../../lib/content-date.ts';
import type { FeatureGuide, GuideDetails } from '../domains/feature-guide.model';
import {
  featureGuidePath,
  featureGuideSlugs,
  type FeatureGuideSlug,
} from './feature-guide-routes.ts';

const detailsBySlug = {
  'todo-calendar': {
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['todo-home', 'calendar-year'],
    wideScreens: ['todo-ipad', 'todo-duo'],
  },
  'recurring-todo': {
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['speak-review', 'todo-home'],
  },
  widgets: {
    group: 'plan',
    updatedAt: '2026-12-28',
    screens: ['widget-home', 'widget-calendar', 'widget-today', 'widget-year'],
  },
  'ai-todo': {
    group: 'voice',
    updatedAt: '2026-12-28',
    screens: ['speak-listening', 'speak-review'],
  },
  'voice-notes': {
    group: 'voice',
    updatedAt: '2026-12-28',
    screens: ['recording-summary', 'recording-todos'],
  },
  'shared-todo': {
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['friend-feed', 'comments-thread'],
    wideScreens: ['friend-duo'],
  },
  nudge: {
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['nudge-banner'],
  },
  comments: {
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['comments-thread'],
    wideScreens: ['comments-duo'],
  },
  'friend-invite': {
    group: 'friends',
    updatedAt: '2026-12-28',
    screens: ['friend-feed'],
  },
  reminders: {
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['todo-home'],
  },
  weather: {
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['weather-clear', 'weather-rain'],
    wideScreens: ['weather-duo', 'weather-ipad'],
  },
  'ai-report': {
    group: 'daily',
    updatedAt: '2026-12-28',
    screens: ['report-weekly', 'cat-badges'],
  },
  customize: {
    group: 'me',
    updatedAt: '2026-12-28',
    screens: ['cat-badges', 'widget-year'],
  },
  premium: {
    group: 'me',
    updatedAt: '2026-12-28',
    screens: ['recording-summary', 'report-weekly'],
  },
} as const satisfies Record<FeatureGuideSlug, GuideDetails>;

export const featureGuides: readonly FeatureGuide[] = featureGuideSlugs.map((slug) => ({
  slug,
  path: featureGuidePath(slug),
  ...detailsBySlug[slug],
}));

const SERVICE_CONTENT_UPDATED_AT = '2026-12-28';
export const featuresHubUpdatedAt = latestContentDate([
  SERVICE_CONTENT_UPDATED_AT,
  ...featureGuides.map(({ updatedAt }) => updatedAt),
]);
