import 'server-only';
import { screenImages } from './data/screen-images';

/** 앱 화면의 크기별 주소를 `next/image`의 `src`로 넘긴다. 전체 목록은 브라우저에 보내지 않는다. */
export function getScreenSource(src: string) {
  const source = screenImages[src];
  if (source === undefined)
    throw new Error(`Unknown screen image: ${src}. Run pnpm images:generate after adding it.`);
  return source;
}
