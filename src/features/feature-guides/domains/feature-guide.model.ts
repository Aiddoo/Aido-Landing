import { zip } from 'es-toolkit';

import type { FeatureGuideSlug, FeatureGuidePath } from '../data/feature-guide-routes';
import type { GuideScreenKey } from '../data/guide-screens';

const featureGroupIds = ['plan', 'voice', 'friends', 'daily', 'me'] as const;
export type FeatureGroupId = (typeof featureGroupIds)[number];

export interface GuideDetails {
  group: FeatureGroupId;
  updatedAt: string;
  screens: readonly [GuideScreenKey, ...GuideScreenKey[]];
  wideScreens?: readonly GuideScreenKey[];
}

export interface FeatureGuide extends GuideDetails {
  slug: FeatureGuideSlug;
  path: FeatureGuidePath;
}

export interface FeatureGroup {
  id: FeatureGroupId;
  lead: FeatureGuide;
  guides: readonly FeatureGuide[];
}

export interface GuideScreenCopy {
  screens: readonly [{ alt: string }, ...{ alt: string; caption: string }[]];
  wideScreens?: readonly { name: string; body: string; alt: string }[];
}

export interface GuideScreens {
  hero: { screen: GuideScreenKey; alt: string };
  examples: { screen: GuideScreenKey; alt: string; caption: string }[];
  wide: { screen: GuideScreenKey; name: string; body: string; alt: string }[];
}

const groupLeads = {
  plan: 'todo-calendar',
  voice: 'ai-todo',
  friends: 'nudge',
  daily: 'weather',
  me: 'customize',
} satisfies Record<FeatureGroupId, FeatureGuideSlug>;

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

export function findBySlug(guides: readonly FeatureGuide[], slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function requireBySlug(guides: readonly FeatureGuide[], slug: FeatureGuideSlug) {
  const guide = findBySlug(guides, slug);
  if (!guide) throw new Error(`Missing feature guide: ${slug}`);
  return guide;
}

export function groupGuides(guides: readonly FeatureGuide[]): FeatureGroup[] {
  return featureGroupIds.map((id) => {
    const members = guides.filter((guide) => guide.group === id);
    return { id, guides: members, lead: requireBySlug(members, groupLeads[id]) };
  });
}

export function relatedGuides(guide: FeatureGuide, guides: readonly FeatureGuide[]) {
  return relatedGuideSlugs[guide.slug].map((slug) => requireBySlug(guides, slug));
}

export function showsPremiumBadge(guide: FeatureGuide) {
  return guide.slug === 'ai-report';
}

export function pairGuideScreens(guide: FeatureGuide, copy: GuideScreenCopy): GuideScreens {
  const [cover, ...examples] = guide.screens;
  const [coverText, ...captions] = copy.screens;
  const wide = guide.wideScreens ?? [];
  const descriptions = copy.wideScreens ?? [];

  if (examples.length !== captions.length || wide.length !== descriptions.length) {
    throw new Error(`Mismatched screen descriptions: ${guide.slug}`);
  }

  return {
    hero: { screen: cover, alt: coverText.alt },
    examples: zip(examples, captions).map(([screen, text]) => ({ screen, ...text })),
    wide: zip([...wide], [...descriptions]).map(([screen, text]) => ({ screen, ...text })),
  };
}

export const FeatureGuidePolicy = {
  findBySlug,
  requireBySlug,
  groups: groupGuides,
  related: relatedGuides,
  showsPremiumBadge,
  screens: pairGuideScreens,
};
