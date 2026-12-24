import { DeviceScreen, type DeviceScreenProps } from '@/components/media/device-screen';
import type { Locale } from '@/i18n/config';

import { getGuideScreen, type GuideScreenKey } from '../data/guide-screens';

export type GuideScreenProps = Omit<DeviceScreenProps, 'device' | 'src' | 'width' | 'height'> & {
  locale: Locale;
  screen: GuideScreenKey;
};

/** 가이드 카탈로그에 등록된 캡처를 언어에 맞춰 보여 준다. */
export function GuideScreen({ locale, screen, ...props }: GuideScreenProps) {
  return <DeviceScreen {...getGuideScreen(locale, screen)} {...props} />;
}
