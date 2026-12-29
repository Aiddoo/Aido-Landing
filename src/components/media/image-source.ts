import { artImages } from './data/art-images';

export interface ImageSource {
  readonly src: string;
  readonly srcSet: string;
}

export function getImageSource(
  path: string,
  catalog: Readonly<Record<string, string>>,
): ImageSource {
  const srcSet = catalog[path];
  if (typeof srcSet === 'string') {
    const src = srcSet.match(/(\S+) \d+w$/)?.[1];
    if (src) return { src, srcSet };
  }
  throw new Error(`Unknown responsive image: ${path}. Run pnpm images:generate after adding it.`);
}

export function getArtSource(path: string) {
  return getImageSource(path, artImages);
}
