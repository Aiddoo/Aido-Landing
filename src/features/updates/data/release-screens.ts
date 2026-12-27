import type { DeviceKind } from '@/components/media/device-frame';
import type { Locale } from '@/i18n/config';

// 1.15.0 출시 화면. iPhone 라이트 모드 데모 계정 캡처를 640px(펼친 iPhone Duo는 1280px) WebP로 줄였다.
// 영어 캡처는 말로 할 일 만들기 결과 시트뿐이라 나머지는 한국어 화면을 함께 쓴다(가이드 화면과 같은 방식).
// 1.16.0 화면(suggestion-rows·report-*)은 iPhone SE 무료 계정의 예시 화면이다. 한영 캡처가 따로 있고,
// 상태 막대·내비 헤더 아래부터 잘라 기기 틀의 섬 자리에 흰 띠를 두었다.
// 1.17.0 캘린더 일정 가져오기 화면(calendar-import-*)은 한영 iPhone 캡처(1206×2622)를 640×1391로 줄였다.
// 1.19.0 화면(todo-written-date부터 todo-duplicate까지)은 한영 iPhone 캡처이고, 다크 모드 캡처가 releases/{언어}/dark/에 함께 있다.
// 2.0.0 화면(v2-*)은 한영 스토어 캡처다.
export const releaseScreenFiles = {
  'v2-home': 'iphone',
  'v2-speak-listening': 'iphone',
  'v2-speak-review': 'iphone',
  'v2-recording-summary': 'iphone',
  'v2-recording-todos': 'android',
  'v2-calendar-year': 'iphone',
  'v2-widget-home': 'android',
  'v2-cat-badges': 'iphone',
  'v2-friend-day': 'iphone',
  'v2-comments': 'iphone',
  'v2-weather-rain': 'iphone',
  'v2-ipad': 'ipad',
  'v2-duo': 'duo-open',
  'v2-first-report': 'iphone',
  'todo-written-date': 'iphone',
  'todo-subtasks': 'iphone',
  'todo-added': 'iphone',
  'todo-saturday': 'iphone',
  'todo-search': 'iphone',
  'todo-paste': 'iphone',
  'todo-undo': 'iphone',
  'todo-duplicate': 'iphone',
  'todo-priority': 'iphone',
  'todo-time': 'iphone',
  'todo-reminder': 'iphone',
  'todo-reminder-list': 'iphone',
  'calendar-import-intro': 'iphone',
  'calendar-import-select': 'iphone',
  'calendar-import-categories': 'iphone',
  'calendar-import-options': 'iphone',
  'calendar-import-done': 'iphone',
  'calendar-import-premium': 'iphone',
  'suggestion-rows': 'iphone',
  'report-summary': 'iphone',
  'report-charts': 'iphone',
  'report-coach': 'iphone',
  'speak-listening': 'iphone',
  'speak-ai-info': 'iphone',
  'speak-review': 'iphone',
  'voice-note-record': 'iphone',
  'voice-note-result': 'iphone',
  'memo-ai-review': 'iphone',
  'repeat-weekdays': 'iphone',
  'paywall-benefits': 'iphone',
  'paywall-compare': 'iphone',
  'usage-card': 'iphone',
  'notification-intro': 'iphone',
  'mypage-two-pane': 'duo-open',
} as const satisfies Record<string, DeviceKind>;

export type ReleaseScreenKey = keyof typeof releaseScreenFiles;

const releaseScreenSizes = {
  iphone: { width: 640, height: 1391 },
  // 개발용 버튼과 떠 있는 탭 바가 보이는 아래쪽을 뺀 펼친 iPhone Duo 화면
  'duo-open': { width: 1280, height: 648 },
  android: { width: 640, height: 1138 },
  ipad: { width: 1280, height: 960 },
} as const satisfies Record<DeviceKind, unknown>;

/** 긴 Android 홈 화면과 아래쪽까지 다 찍은 펼친 iPhone Duo의 실제 크기 */
const ownScreenSizes: Partial<Record<ReleaseScreenKey, { width: number; height: number }>> = {
  'v2-widget-home': { width: 640, height: 1422 },
  'v2-duo': { width: 1280, height: 900 },
};

/** 언어마다 다른 캡처를 쓰는 화면의 높이. 영어 결과 시트는 아래쪽만 찍혔다. */
const localeScreenHeights: Partial<Record<ReleaseScreenKey, Record<Locale, number>>> = {
  'speak-review': { ko: 1391, en: 853 },
};

/** 일부만 쓴 캡처의 실제 높이. 결제 화면은 가격 카드·구매 버튼 위까지, 1.16.0 화면은 내비 헤더 아래부터다. */
const croppedScreenHeights: Partial<Record<ReleaseScreenKey, number>> = {
  'suggestion-rows': 1062,
  'report-summary': 1062,
  'report-charts': 1062,
  'report-coach': 1062,
  'paywall-benefits': 835,
  'paywall-compare': 1071,
  'usage-card': 724,
};

/** 다크 모드 캡처가 함께 있는 화면. 방문자의 화면 모드에 맞춰 바뀐다. */
const darkScreens: ReadonlySet<ReleaseScreenKey> = new Set([
  'todo-written-date',
  'todo-subtasks',
  'todo-added',
  'todo-saturday',
  'todo-search',
  'todo-paste',
  'todo-undo',
  'todo-duplicate',
] satisfies ReleaseScreenKey[]);

export function getReleaseScreen(locale: Locale, key: ReleaseScreenKey) {
  const device = releaseScreenFiles[key];
  const size = ownScreenSizes[key] ?? releaseScreenSizes[device];
  return {
    device,
    src: `/app-assets/releases/${locale}/${key}.webp`,
    darkSrc: darkScreens.has(key) ? `/app-assets/releases/${locale}/dark/${key}.webp` : undefined,
    width: size.width,
    height: localeScreenHeights[key]?.[locale] ?? croppedScreenHeights[key] ?? size.height,
  };
}
