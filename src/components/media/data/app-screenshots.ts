import type { Locale } from '@/i18n/config';

export const screenshotFiles = {
  friend: ['ios', 'friend-feed'],
  comments: ['android', 'todo-comments'],
  week: ['ios', 'home-week'],
  year: ['android', 'home-year'],
  speak: ['ios', 'speak-listening'],
  split: ['android', 'speak-review'],
  recording: ['ios', 'recording-summary'],
  recordingTodos: ['android', 'recording-todos'],
  weather: ['ios', 'weather-clear'],
  androidWeather: ['android', 'weather-rain'],
  report: ['ios', 'report-weekly'],
  badges: ['ios', 'cat-badges'],
} as const;

export type AppScreenshotKey = keyof typeof screenshotFiles;
export const SERVICE_CONTENT_UPDATED_AT = '2026-12-28';

export function getAppScreenshot(locale: Locale, key: AppScreenshotKey) {
  const [platform, filename] = screenshotFiles[key];
  return {
    device: platform === 'ios' ? ('iphone' as const) : ('android' as const),
    src: `/app-assets/screenshots/${locale}/${platform}/${filename}.webp`,
    width: 480,
    height: platform === 'ios' ? 1044 : 853,
    platform,
  };
}
