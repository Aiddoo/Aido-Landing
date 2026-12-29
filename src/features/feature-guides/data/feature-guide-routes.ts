export const featureGuideSlugs = [
  'todo-calendar',
  'recurring-todo',
  'widgets',
  'ai-todo',
  'voice-notes',
  'shared-todo',
  'nudge',
  'comments',
  'friend-invite',
  'reminders',
  'weather',
  'ai-report',
  'customize',
  'premium',
] as const;

export type FeatureGuideSlug = (typeof featureGuideSlugs)[number];

export type FeatureGuidePath = `/features/${FeatureGuideSlug}`;

export function featureGuidePath(slug: FeatureGuideSlug): FeatureGuidePath {
  return `/features/${slug}`;
}
