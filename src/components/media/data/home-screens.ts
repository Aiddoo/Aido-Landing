import type { Locale } from '@/i18n/config';

// 홈에 쓰는 실제 앱 화면(라이트). 기기 테두리는 CSS로 그린다.
// report는 1.16.0 iPhone SE 예시 리포트를 내비 헤더 아래부터 잘라 썼다(release-screens.ts).
const homeScreenDevices = {
  iphone: { width: 900, height: 1957 },
  'duo-open': { width: 1440, height: 1010 },
} as const;

export type HomeScreenDevice = keyof typeof homeScreenDevices;

export const homeScreenFiles = {
  today: 'iphone',
  'ai-voice': 'iphone',
  repeat: 'iphone',
  'friend-feed': 'iphone',
  'paw-board': 'iphone',
  widgets: 'iphone',
  report: 'iphone',
  reminders: 'iphone',
  'duo-open': 'duo-open',
} as const satisfies Record<string, HomeScreenDevice>;

export type HomeScreenKey = keyof typeof homeScreenFiles;

/** 기기 기본 크기와 다른 화면의 실제 크기 */
const screenSizes: Partial<Record<HomeScreenKey, { width: number; height: number }>> = {
  report: { width: 750, height: 1244 },
};

export function getHomeScreen(locale: Locale, screen: HomeScreenKey) {
  const device = homeScreenFiles[screen];
  return {
    src: `/app-assets/home/${locale}/${screen}.webp`,
    device,
    ...(screenSizes[screen] ?? homeScreenDevices[device]),
  } as const;
}
