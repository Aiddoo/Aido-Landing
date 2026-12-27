import { createHash } from 'node:crypto';
import { glob, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

import { catImages } from '@/components/marketing/cat-figure';
import { getAppScreenshot, screenshotFiles } from '@/components/media/data/app-screenshots';
import { artImages } from '@/components/media/data/art-images';
import {
  getHomeScreen,
  getHomeWidget,
  homeScreenFiles,
  homeWidgetSizes,
} from '@/components/media/data/home-screens';
import { screenImages } from '@/components/media/data/screen-images';
import { getGuideScreen, guideScreenFiles } from '@/features/feature-guides/data/guide-screens';
import { getReleaseScreen, releaseScreenFiles } from '@/features/updates/data/release-screens';
import { locales } from '@/i18n/config';
import { profileCats } from '@/lib/profile-cats';

import sourceHashes from './image-source-hashes.json' with { type: 'json' };

const MAX_VARIANT_BYTES = 300 * 1024;

const hash = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex').slice(0, 12);

function keysOf<T extends object>(value: T) {
  return Object.keys(value).filter((key): key is Extract<keyof T, string> => key in value);
}

function catalogSources() {
  return new Set([
    '/logo-small.webp',
    ...Object.values(profileCats),
    ...Object.values(catImages),
    ...locales.flatMap((locale) => [
      ...keysOf(homeScreenFiles).map((key) => getHomeScreen(locale, key).src),
      ...keysOf(homeWidgetSizes).map((key) => getHomeWidget(locale, key).src),
      ...keysOf(screenshotFiles).map((key) => getAppScreenshot(locale, key).src),
      ...keysOf(guideScreenFiles).map((key) => getGuideScreen(locale, key).src),
      ...keysOf(releaseScreenFiles).flatMap((key) => {
        const { src, darkSrc } = getReleaseScreen(locale, key);
        return darkSrc === undefined ? [src] : [src, darkSrc];
      }),
    ]),
  ]);
}

describe('앱 이미지', () => {
  it('화면 목록에 있는 이미지만 저장소에 있다', async () => {
    const files = await Array.fromAsync(glob('public/app-assets/**/*.*'));
    expect(
      ['/logo-small.webp', ...files.map((file) => file.replace(/^public/, ''))].toSorted(),
    ).toEqual([...catalogSources()].toSorted());
  });

  it('원본을 바꾸면 pnpm images:generate도 다시 돌린다', async () => {
    const hashes = await Promise.all(
      [...catalogSources()].map(async (src) => [src, hash(await readFile(`public${src}`))]),
    );
    expect(sourceHashes).toEqual(Object.fromEntries(hashes));
  });

  it('브라우저에 보내는 목록에는 고양이와 로고만 있다', () => {
    expect(Object.keys(artImages).toSorted()).toEqual(
      ['/logo-small.webp', ...Object.values(profileCats), ...Object.values(catImages)].toSorted(),
    );
  });

  it('크기별 파일은 목록과 같고 이름의 해시·너비·용량이 맞는다', async () => {
    // Given
    const widths = new Map(
      Object.values({ ...artImages, ...screenImages })
        .flatMap((srcSet) => srcSet.split(', '))
        .map((variant) => {
          const [src = '', descriptor = ''] = variant.split(' ');
          return [path.basename(src), Number.parseInt(descriptor, 10)] as const;
        }),
    );

    // When
    const files = await readdir('public/responsive');
    const broken = await Promise.all(
      files.map(async (name) => {
        const bytes = await readFile(path.join('public/responsive', name));
        const { width } = await sharp(bytes).metadata();
        const isValid =
          name.endsWith(`-${hash(bytes)}.webp`) &&
          bytes.length <= MAX_VARIANT_BYTES &&
          width === widths.get(name);
        return isValid ? [] : [name];
      }),
    );

    // Then
    expect(files.toSorted()).toEqual([...widths.keys()].toSorted());
    expect(broken.flat()).toEqual([]);
  });
});
