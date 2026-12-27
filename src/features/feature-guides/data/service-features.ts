import type { AppScreenshotKey } from '@/components/media/data/app-screenshots';

export const serviceFeatures = [
  { id: 'friends', screenshots: ['friend', 'comments'] },
  { id: 'planning', screenshots: ['week', 'year'] },
  { id: 'ai', screenshots: ['speak', 'split'] },
  { id: 'recordings', screenshots: ['recording', 'recordingTodos'] },
  { id: 'weather', screenshots: ['weather', 'androidWeather'] },
  { id: 'insights', screenshots: ['report', 'badges'] },
] as const satisfies ReadonlyArray<{
  id: string;
  screenshots: readonly AppScreenshotKey[];
}>;

export type ServiceFeatureId = (typeof serviceFeatures)[number]['id'];
