import type { Locale } from '@/i18n/config';

// 홈에 쓰는 2.0.0 실제 앱 화면(라이트). 기기 테두리는 CSS로 그린다.
const homeScreenDevices = {
  iphone: { width: 900, height: 1957 },
  ipad: { width: 1440, height: 1080 },
  'duo-open': { width: 1440, height: 1013 },
} as const;

export type HomeScreenDevice = keyof typeof homeScreenDevices;

export const homeScreenFiles = {
  today: 'iphone',
  speak: 'iphone',
  split: 'iphone',
  'friend-feed': 'iphone',
  comments: 'iphone',
  report: 'iphone',
  'calendar-year': 'iphone',
  tablet: 'ipad',
  'duo-open': 'duo-open',
} as const satisfies Record<string, HomeScreenDevice>;

export type HomeScreenKey = keyof typeof homeScreenFiles;

export function getHomeScreen(locale: Locale, screen: HomeScreenKey) {
  const device = homeScreenFiles[screen];
  return {
    src: `/app-assets/home/${locale}/${screen}.webp`,
    device,
    ...homeScreenDevices[device],
  } as const;
}

/** 홈 화면 위젯. 모서리가 둥글게 뚫려 있어 기기 틀 없이 붙인다. */
export const homeWidgetSizes = {
  today: { width: 1280, height: 618 },
  calendar: { width: 1280, height: 1366 },
  year: { width: 640, height: 640 },
} as const;

export type HomeWidgetKey = keyof typeof homeWidgetSizes;

export function getHomeWidget(locale: Locale, widget: HomeWidgetKey) {
  return {
    src: `/app-assets/home/${locale}/widget-${widget}.webp`,
    ...homeWidgetSizes[widget],
  } as const;
}
