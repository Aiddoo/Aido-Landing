import type { CrayonTone } from '@/components/sketch/crayon-tone';

import type { FeatureGroupId } from '../domains/feature-guide.model';

/** 기능 묶음마다 정해 둔 색. 기능 소개와 각 가이드가 같은 색을 쓴다. */
export const groupTones = {
  plan: 'yellow',
  voice: 'purple',
  friends: 'pink',
  daily: 'blue',
  me: 'mint',
} as const satisfies Record<FeatureGroupId, CrayonTone>;
