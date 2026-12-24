import { DeviceScreen, type DeviceScreenProps } from '@/components/media/device-screen';
import type { Locale } from '@/i18n/config';

import { getReleaseScreen, type ReleaseScreenKey } from '../data/release-screens';

export type ReleaseScreenProps = Omit<
  DeviceScreenProps,
  'device' | 'src' | 'darkSrc' | 'width' | 'height'
> & {
  locale: Locale;
  screen: ReleaseScreenKey;
};

/** 출시 기록에 등록된 캡처를 언어와 화면 모드에 맞춰 보여 준다. */
export function ReleaseScreen({ locale, screen, ...props }: ReleaseScreenProps) {
  return <DeviceScreen {...getReleaseScreen(locale, screen)} {...props} />;
}
