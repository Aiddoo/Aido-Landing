import { DeviceScreen, type DeviceScreenProps } from '@/components/media/device-screen';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { getScreenSource } from '@/components/media/screen-source.server';
import type { Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

import { getGuideScreen, type GuideScreenKey } from '../data/guide-screens';

export type GuideScreenProps = Omit<
  DeviceScreenProps,
  'device' | 'src' | 'darkSrc' | 'width' | 'height'
> & {
  locale: Locale;
  screen: GuideScreenKey;
};

/** 가이드 카탈로그에 등록된 캡처를 언어에 맞춰 보여 준다. 홈 화면 위젯은 기기 틀 없이 위젯만 보인다. */
export function GuideScreen({ locale, screen, className, ...props }: GuideScreenProps) {
  const { device, src, ...size } = getGuideScreen(locale, screen);
  if (device !== 'widget') {
    return <DeviceScreen device={device} src={src} {...size} className={className} {...props} />;
  }

  return (
    <ResponsiveImage
      source={getScreenSource(src)}
      {...size}
      className={cn('h-auto w-full', className)}
      {...props}
    />
  );
}
