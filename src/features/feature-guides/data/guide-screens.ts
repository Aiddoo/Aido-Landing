import type { DeviceKind } from '@/components/media/device-frame';
import type { Locale } from '@/i18n/config';

/** 기기 화면 캡처 또는 배경이 투명한 홈 화면 위젯 */
export type CaptureKind = DeviceKind | 'widget';

// 2.0.0 스토어 캡처(라이트 모드, 한영 예시 계정)를 640px(iPad·펼친 iPhone Duo·넓은 위젯은 1280px) WebP로 줄였다.
// 위젯은 Android 위젯만 잘라 낸 투명 배경 캡처다. voice-add·memo-ai는 1.15.0 소개 페이지의 이전 화면 비교에만 쓴다.
export const guideScreenFiles = {
  'todo-home': 'iphone',
  'calendar-year': 'iphone',
  'todo-ipad': 'ipad',
  'todo-duo': 'duo-open',
  'speak-listening': 'iphone',
  'speak-review': 'iphone',
  'recording-summary': 'iphone',
  'recording-todos': 'android',
  'widget-home': 'android',
  'widget-calendar': 'widget',
  'widget-today': 'widget',
  'widget-year': 'widget',
  'nudge-banner': 'iphone',
  'friend-feed': 'android',
  'friend-duo': 'duo-open',
  'comments-thread': 'iphone',
  'comments-duo': 'duo-open',
  'weather-clear': 'iphone',
  'weather-rain': 'iphone',
  'weather-rain-android': 'android',
  'weather-duo': 'duo-open',
  'weather-ipad': 'ipad',
  'report-weekly': 'iphone',
  'cat-badges': 'iphone',
  'voice-add': 'iphone',
  'memo-ai': 'iphone',
} as const satisfies Record<string, CaptureKind>;

export type GuideScreenKey = keyof typeof guideScreenFiles;

const guideScreenSizes = {
  iphone: { width: 640, height: 1391 },
  android: { width: 640, height: 1138 },
  'duo-open': { width: 1280, height: 900 },
  ipad: { width: 1280, height: 1707 },
  widget: { width: 640, height: 640 },
} as const satisfies Record<CaptureKind, unknown>;

/** 가로로 찍은 iPad, 긴 Android 홈 화면, 정사각형이 아닌 위젯의 실제 크기 */
const ownScreenSizes: Partial<Record<GuideScreenKey, { width: number; height: number }>> = {
  'todo-ipad': { width: 1280, height: 960 },
  'widget-home': { width: 640, height: 1422 },
  'widget-calendar': { width: 1280, height: 1366 },
  'widget-today': { width: 1280, height: 618 },
};

export function getGuideScreen(locale: Locale, key: GuideScreenKey) {
  const device = guideScreenFiles[key];
  return {
    device,
    src: `/app-assets/guides/${locale}/${key}.webp`,
    ...(ownScreenSizes[key] ?? guideScreenSizes[device]),
  };
}
