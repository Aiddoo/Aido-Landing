import { getArtSource } from '@/components/media/image-source';
import { ResponsiveImage, type ResponsiveImageOptions } from '@/components/media/responsive-image';
import { cn } from '@/lib/utils';

export const catImages = {
  hi: '/app-assets/cat-hi.webp',
  note: '/app-assets/cat-note.webp',
  yarn: '/app-assets/cat-yarn.webp',
} as const;

export interface CatFigureProps extends Omit<ResponsiveImageOptions, 'alt'> {
  pose: keyof typeof catImages;
  /** 뜻이 있을 때만 적는다. 비우면 장식으로 다룬다. */
  alt?: string;
}

/** 오려 붙인 아이두 고양이 */
export function CatFigure({ pose, alt = '', className, ...props }: CatFigureProps) {
  return (
    <ResponsiveImage
      source={getArtSource(catImages[pose])}
      alt={alt}
      width={480}
      height={480}
      className={cn('h-auto cutout', className)}
      {...props}
    />
  );
}
