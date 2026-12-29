import { getArtSource } from '@/components/media/image-source';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { HStack, type HStackProps } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { brandNames } from '@/lib/seo';
import { cn } from '@/lib/utils';

export type BrandLogoProps = Omit<HStackProps, 'children'> & {
  locale: Locale;
};

/** 앱 아이콘 고양이와 서비스 이름 */
export function BrandLogo({ locale, className, ...props }: BrandLogoProps) {
  return (
    <HStack align="center" gap={2} className={cn('shrink-0', className)} {...props}>
      <ResponsiveImage
        source={getArtSource('/logo-small.webp')}
        alt=""
        width={40}
        height={40}
        sizes="40px"
        className="size-9 rounded-md sm:size-10"
      />
      <span className="font-display text-[1.375rem] leading-none font-bold sm:text-[1.5625rem]">
        {brandNames[locale]}
      </span>
    </HStack>
  );
}
