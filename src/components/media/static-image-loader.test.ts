import { describe, expect, it } from 'vitest';

import { profileCats } from '@/lib/profile-cats';

import staticImageLoader from './static-image-loader';

const screen = '/responsive/today-320-a.webp 320w, /responsive/today-480-b.webp 480w';

describe('staticImageLoader', () => {
  it('요청한 너비를 채우는 가장 작은 파일을 고른다', () => {
    expect(staticImageLoader({ src: screen, width: 240 })).toBe('/responsive/today-320-a.webp');
    expect(staticImageLoader({ src: screen, width: 480 })).toBe('/responsive/today-480-b.webp');
  });

  it('원본보다 큰 너비를 요청하면 가장 큰 파일을 준다', () => {
    expect(staticImageLoader({ src: screen, width: 1280 })).toBe('/responsive/today-480-b.webp');
  });

  it('고양이는 경로만으로 찾는다', () => {
    expect(staticImageLoader({ src: profileCats.siamese, width: 96 })).toMatch(
      /^\/responsive\/cat-siamese-96-[0-9a-f]{12}\.webp$/,
    );
  });

  it('목록에 없는 경로는 오류로 알린다', () => {
    expect(() => staticImageLoader({ src: '/app-assets/missing.webp', width: 96 })).toThrow(
      '/app-assets/missing.webp',
    );
  });
});
