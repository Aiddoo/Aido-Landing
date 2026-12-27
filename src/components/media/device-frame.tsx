import { cva } from 'class-variance-authority';
import type { CSSProperties } from 'react';

import { Box, type BoxProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

export type DeviceKind = 'iphone' | 'android' | 'ipad' | 'duo-open';

// 테두리와 둥글기는 기기 폭(cqw)에 비례해야 크기가 달라도 같은 기기로 보인다.
const frameVariants = cva('sketch-phone relative bg-white', {
  variants: {
    device: {
      iphone: 'rounded-[15cqw] p-[3.4cqw] [--sketch-phone-width:26cqw]',
      android: 'rounded-[12cqw] p-[3.4cqw] [--sketch-phone-width:21cqw]',
      ipad: null,
      'duo-open': 'rounded-[4.8cqw] p-[1.4cqw] [--sketch-phone-width:9cqw]',
    },
    landscape: { true: null, false: null },
  },
  compoundVariants: [
    {
      device: 'ipad',
      landscape: false,
      className: 'rounded-[7cqw] p-[2.4cqw] [--sketch-phone-width:13cqw]',
    },
    {
      device: 'ipad',
      landscape: true,
      className: 'rounded-[3.9cqw] p-[1.7cqw] [--sketch-phone-width:9cqw]',
    },
  ],
});

const screenVariants = cva('relative aspect-(--screen-ratio) overflow-hidden bg-white', {
  variants: {
    device: {
      iphone: 'rounded-[11.6cqw]',
      android: 'rounded-[8.6cqw]',
      ipad: null,
      'duo-open': 'rounded-[3.4cqw]',
    },
    landscape: { true: null, false: null },
  },
  compoundVariants: [
    { device: 'ipad', landscape: false, className: 'rounded-[4.6cqw]' },
    { device: 'ipad', landscape: true, className: 'rounded-[2.2cqw]' },
  ],
});

export type DeviceFrameProps = BoxProps & {
  device: DeviceKind;
  /** 화면의 가로/세로 비율. 내용이 오기 전에도 자리를 차지한다. */
  ratio: number;
};

/** 앱 화면을 두르는 손그림 기기 틀. 화면은 어느 모드에서나 실제 캡처 그대로 보여 준다. */
export function DeviceFrame({ device, ratio, className, children, ...props }: DeviceFrameProps) {
  const ratioStyle: CSSProperties & { '--screen-ratio': number } = { '--screen-ratio': ratio };
  const landscape = ratio > 1;
  return (
    <Box data-device={device} className={cn('@container w-full', className)} {...props}>
      <Box className={frameVariants({ device, landscape })}>
        <Box className={screenVariants({ device, landscape })} style={ratioStyle}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
