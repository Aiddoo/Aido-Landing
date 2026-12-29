'use client';

import { useState } from 'react';

import { getArtSource } from '@/components/media/image-source';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { Doodle } from '@/components/sketch/doodle';
import { StickyNote } from '@/components/sketch/sticky-note';
import { Button } from '@/components/ui/button';
import { Box, VStack, type VStackProps } from '@/components/ui/layout';
import type { NudgeDemoContent } from '@/i18n/messages/home';
import { profileCats } from '@/lib/profile-cats';
import { cn } from '@/lib/utils';

/** 찌를 때마다 하나씩 찍히는 발자국 자리(%) */
const PRINTS = [
  { left: '-12%', top: '78%', rotate: '-20deg' },
  { left: '88%', top: '92%', rotate: '14deg' },
  { left: '96%', top: '-6%', rotate: '30deg' },
  { left: '-6%', top: '-10%', rotate: '-12deg' },
  { left: '30%', top: '104%', rotate: '24deg' },
  { left: '104%', top: '48%', rotate: '-28deg' },
];

export type NudgeDemoProps = Omit<VStackProps, 'children' | 'content'> & {
  content: NudgeDemoContent;
};

/** 친구 고양이를 눌러 콕 찌르기를 해 본다. */
export function NudgeDemo({ content, className, ...props }: NudgeDemoProps) {
  const [count, setCount] = useState(0);
  const status = (count === 1 ? content.countOne : content.countOther).replace(
    '{count}',
    String(count),
  );
  return (
    <VStack align="center" gap={4} className={cn('w-32 sm:w-40 lg:w-52', className)} {...props}>
      <StickyNote aria-live="polite" className="z-3 -mx-6 -rotate-3 self-stretch">
        {content.messages[count % content.messages.length]}
      </StickyNote>
      <Box className="relative">
        <Button
          variant="ghost"
          aria-label={content.action}
          onClick={() => setCount(count + 1)}
          className="relative rounded-full p-0 duration-200 ease-spring hover:bg-transparent active:not-aria-[haspopup]:scale-x-107 active:not-aria-[haspopup]:scale-y-88"
        >
          <ResponsiveImage
            source={getArtSource(profileCats.orange_tabby)}
            alt=""
            width={208}
            height={208}
            sizes="(min-width: 1024px) 208px, 160px"
            className="rounded-full"
          />
          <span aria-hidden="true" className="absolute -inset-[4%] sketch-ring text-foreground" />
        </Button>
        {PRINTS.slice(0, count).map((position) => (
          <Doodle
            key={position.rotate}
            name="paw"
            style={position}
            className="absolute w-8 animate-pop text-stamp"
          />
        ))}
      </Box>
      <p className="text-center text-label font-bold">{count === 0 ? content.hint : status}</p>
    </VStack>
  );
}
