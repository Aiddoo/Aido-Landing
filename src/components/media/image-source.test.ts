import { describe, expect, it } from 'vitest';

import { getArtSource, getImageSource } from './image-source';

describe('반응형 이미지', () => {
  it('원본이 900px이면 실제 후보를 그대로 쓰고 기본 주소도 900px 파일을 가리킨다', () => {
    // Given
    const srcSet = '/responsive/today-640.webp 640w, /responsive/today-900.webp 900w';

    // When
    const source = getImageSource('/today.webp', { '/today.webp': srcSet });

    // Then
    expect(source).toEqual({ src: '/responsive/today-900.webp', srcSet });
  });

  it('후보가 하나이면 같은 파일을 기본 주소로 쓴다', () => {
    // Given
    const srcSet = '/responsive/icon-48.webp 48w';

    // When
    const source = getImageSource('/icon.webp', { '/icon.webp': srcSet });

    // Then
    expect(source).toEqual({ src: '/responsive/icon-48.webp', srcSet });
  });

  it('등록하지 않은 그림은 빠진 경로를 알린다', () => {
    // Given
    const path = '/app-assets/missing.webp';

    // When
    const getMissingImage = () => getArtSource(path);

    // Then
    expect(getMissingImage).toThrow(path);
  });
});
