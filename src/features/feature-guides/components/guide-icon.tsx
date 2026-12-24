import {
  Bell,
  CalendarDays,
  ChartColumn,
  CloudSun,
  Crown,
  Gift,
  type LucideIcon,
  type LucideProps,
  MessageCircle,
  Mic,
  NotebookPen,
  Palette,
  PawPrint,
  Repeat,
  Users,
} from 'lucide-react';

import type { FeatureGuideSlug } from '../data/feature-guides';

const guideIcons: Record<FeatureGuideSlug, LucideIcon> = {
  'todo-calendar': CalendarDays,
  'recurring-todo': Repeat,
  'ai-todo': Mic,
  memo: NotebookPen,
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
