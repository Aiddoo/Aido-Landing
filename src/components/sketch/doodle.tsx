import type { ComponentProps, CSSProperties } from 'react';

import { cn } from '@/lib/utils';

import sprite from './assets/doodles.svg';

/** 그림마다 원본 viewBox 크기. 너비만 정하면 높이는 비율대로 따라온다. */
const doodles = {
  arrow: [96, 70],
  bell: [110, 116],
  bird: [64, 30],
  cat: [150, 128],
  clock: [116, 120],
  cloud: [214, 112],
  'cloud-small': [150, 80],
  'cloud-wide': [268, 96],
  cup: [116, 120],
  fish: [146, 84],
  gift: [112, 112],
  heart: [100, 96],
  moon: [116, 120],
  paw: [20, 20],
  pencil: [130, 120],
  plane: [170, 110],
  rain: [90, 50],
  shoe: [150, 92],
  stamp: [140, 140],
  star: [52, 54],
  sun: [132, 132],
  yarn: [140, 104],
} as const satisfies Record<string, readonly [number, number]>;

type DoodleName = keyof typeof doodles;

const fills = {
  yellow: 'var(--doodle-yellow)',
  orange: 'var(--doodle-orange)',
  blue: 'var(--doodle-blue)',
  pink: 'var(--doodle-pink)',
  purple: 'var(--doodle-purple)',
  white: 'var(--doodle-white)',
} as const;

export interface DoodleProps extends Omit<ComponentProps<'svg'>, 'children' | 'fill' | 'viewBox'> {
  name: DoodleName;
  /** 색연필로 칠한 안쪽 색. 선은 글자색을 따른다. */
  fill?: keyof typeof fills;
}

/** 뜻을 더하지 않는 손그림. 화면 낭독기에서 숨긴다. */
export function Doodle({ name, fill = 'white', className, style, ...props }: DoodleProps) {
  const [width, height] = doodles[name];
  const fillStyle: CSSProperties & { '--doodle-fill': string } = {
    '--doodle-fill': fills[fill],
    aspectRatio: `${width} / ${height}`,
    ...style,
  };
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      data-slot="doodle"
      className={cn('pointer-events-none shrink-0 overflow-visible fill-current', className)}
      style={fillStyle}
      {...props}
    >
      <use href={`${sprite.src}#${name}`} />
    </svg>
  );
}
