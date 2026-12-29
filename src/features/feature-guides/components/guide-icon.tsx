import {
  AudioLines,
  Bell,
  CalendarDays,
  ChartColumn,
  CloudSun,
  Crown,
  Gift,
  LayoutGrid,
  type LucideIcon,
  type LucideProps,
  MessageCircle,
  Mic,
  Palette,
  PawPrint,
  Repeat,
  Users,
} from 'lucide-react';

import type { FeatureGuideSlug } from '../data/feature-guide-routes';

const guideIcons: Record<FeatureGuideSlug, LucideIcon> = {
  'todo-calendar': CalendarDays,
  'recurring-todo': Repeat,
  widgets: LayoutGrid,
  'ai-todo': Mic,
  'voice-notes': AudioLines,
  'shared-todo': Users,
  nudge: PawPrint,
  comments: MessageCircle,
  'friend-invite': Gift,
  reminders: Bell,
  weather: CloudSun,
  'ai-report': ChartColumn,
  customize: Palette,
  premium: Crown,
};

export function GuideIcon({ slug, ...props }: LucideProps & { slug: FeatureGuideSlug }) {
  const Icon = guideIcons[slug];
  return <Icon aria-hidden="true" {...props} />;
}
