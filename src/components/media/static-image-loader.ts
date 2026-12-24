'use client';

import type { ImageLoaderProps } from 'next/image';

import { artImages } from './data/art-images';

/** `src`는 고양이·로고의 경로이거나 `getScreenSource()`가 준 srcset(`주소 너비w, …`)이다. */
export default function staticImageLoader({ src, width }: ImageLoaderProps) {
  const variants = (artImages[src] ?? src).split(', ').map((variant) => {
    const [url = '', descriptor = ''] = variant.split(' ');
    return { url, width: Number.parseInt(descriptor, 10) };
  });
  const match = variants.find((variant) => variant.width >= width) ?? variants.at(-1);
  if (match === undefined || Number.isNaN(match.width))
    throw new Error(`Unknown responsive image: ${src}. Run pnpm images:generate after adding it.`);
  return match.url;
}
