import Image from 'next/image';
import type { ComponentProps } from 'react';

import {
  getHomeScreen,
  getHomeWidget,
  type HomeScreenKey,
  type HomeWidgetKey,
} from '@/components/media/data/home-screens';
import type { Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

import { DeviceFrame, type DeviceKind } from './device-frame';
import { getScreenSource } from './screen-source.server';

export interface DeviceScreenProps extends Omit<
  ComponentProps<typeof Image>,
  'src' | 'width' | 'height' | 'fill' | 'overrideSrc' | 'className'
> {
  device: DeviceKind;
  src: string;
  /** 다크 모드에서 대신 보여 줄 캡처. 없으면 밝은 화면을 그대로 쓴다. */
  darkSrc?: string | undefined;
  /** 원본 이미지 크기 */
  width: number;
  height: number;
  className?: string | undefined;
}

/** 실제 앱 캡처를 기기 틀에 넣는다. */
export function DeviceScreen({
  device,
  src,
  darkSrc,
  width,
  height,
  className,
  ...imageProps
}: DeviceScreenProps) {
  return (
    <DeviceFrame device={device} ratio={width / height} className={className}>
      <Image
        src={getScreenSource(src)}
        fill
        className={cn('object-cover', darkSrc && 'dark:hidden')}
        {...imageProps}
      />
      {/* 숨긴 lazy 이미지는 내려받지 않으므로 화면 모드에 맞는 한 장만 받는다. */}
      {darkSrc && (
        <Image
          src={getScreenSource(darkSrc)}
          fill
          className="hidden object-cover dark:block"
          {...imageProps}
          preload={false}
        />
      )}
    </DeviceFrame>
  );
}

export const HOME_PHONE_SIZES = '(min-width: 1280px) 289px, 233px';

export type HomeScreenProps = Omit<DeviceScreenProps, 'device' | 'src' | 'width' | 'height'> & {
  locale: Locale;
  screen: HomeScreenKey;
};

/** 홈 카탈로그에 등록된 캡처를 언어에 맞춰 보여 준다. */
export function HomeScreen({ locale, screen, ...props }: HomeScreenProps) {
  return <DeviceScreen {...getHomeScreen(locale, screen)} {...props} />;
}

export type HomeWidgetProps = Omit<
  ComponentProps<typeof Image>,
  'src' | 'width' | 'height' | 'fill' | 'overrideSrc'
> & {
  locale: Locale;
  widget: HomeWidgetKey;
};

/** 실제 위젯을 오려 붙인 것처럼 보여 준다. */
export function HomeWidget({ locale, widget, className, ...props }: HomeWidgetProps) {
  const { src, ...size } = getHomeWidget(locale, widget);
  return (
    <Image
      src={getScreenSource(src)}
      className={cn('h-auto drop-shadow-lg', className)}
      {...size}
      {...props}
    />
  );
}
