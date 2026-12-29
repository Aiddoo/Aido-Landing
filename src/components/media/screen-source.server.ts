import 'server-only';
import { screenImages } from './data/screen-images';
import { getImageSource } from './image-source';

export function getScreenSource(path: string) {
  return getImageSource(path, screenImages);
}
