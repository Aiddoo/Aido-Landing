import { getArtSource } from '@/components/media/image-source';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { HStack, VStack, type VStackProps } from '@/components/ui/layout';
import { type ProfileCatKey, profileCats } from '@/lib/profile-cats';
import { cn } from '@/lib/utils';

export type StickyNoteProps = VStackProps & {
  tone?: 'yellow' | 'paper';
  /** 쪽지를 보낸 친구. 앱의 콕 찌르기처럼 프로필 고양이와 이름을 보여 준다. */
  sender?: { cat: ProfileCatKey; name: string };
};

/** 화면 위에 붙인 손글씨 쪽지. 위치와 기울기는 쓰는 쪽이 정한다. */
export function StickyNote({
  tone = 'paper',
  sender,
  className,
  children,
  ...props
}: StickyNoteProps) {
  return (
    <VStack
      gap={1}
      data-slot="sticky-note"
      className={cn(
        'sketch-frame max-w-56 px-5 pt-3.5 pb-4 font-display text-[clamp(1.375rem,1.9vw,1.6875rem)] leading-[1.15] font-bold text-balance sketch-frame-sm',
        tone === 'yellow' ? 'bg-crayon-yellow' : 'bg-card',
        className,
      )}
      {...props}
    >
      {sender && (
        <HStack align="center" gap={2} className="font-sans text-micro font-bold">
          <ResponsiveImage
            source={getArtSource(profileCats[sender.cat])}
            alt=""
            width={26}
            height={26}
            sizes="26px"
            className="size-6.5 rounded-sm"
          />
          {sender.name}
        </HStack>
      )}
      {children}
    </VStack>
  );
}
