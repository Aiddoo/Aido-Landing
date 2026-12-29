import { getImageProps, type ImageProps } from 'next/image';

import type { ImageSource } from './image-source';

export interface ResponsiveImageOptions extends Pick<
  ImageProps,
  'alt' | 'className' | 'preload' | 'fetchPriority'
> {
  sizes: string;
}

type Dimensions =
  | { fill: true; width?: never; height?: never }
  | { fill?: false; width: number; height: number };

type ResponsiveImageProps = ResponsiveImageOptions & Dimensions & { source: ImageSource };

export function ResponsiveImage({ source, sizes, ...options }: ResponsiveImageProps) {
  const {
    props: { src, alt, ...attributes },
  } = getImageProps({ ...options, src: source.src, unoptimized: true });

  // Safari가 후보 목록보다 먼저 기본 파일을 요청하지 않도록 src를 마지막에 둔다.
  return <img {...attributes} alt={alt} sizes={sizes} srcSet={source.srcSet} src={src} />;
}
