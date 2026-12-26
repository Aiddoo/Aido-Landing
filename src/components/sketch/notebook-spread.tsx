import type { ReactNode } from 'react';

import { Box, VStack } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

import { CrayonPreload } from './crayon-preload';
import { type CrayonTone, crayonToneVariants } from './crayon-tone';
import { SketchCard, type SketchCardProps } from './sketch-card';

export type NotebookSpreadProps = Omit<SketchCardProps, 'tone'> & {
  /** 오른쪽 장의 바탕색 */
  sceneTone: CrayonTone;
  /** 오른쪽 장의 그림 */
  scene: ReactNode;
};

/** 펼친 스프링 노트. 왼쪽 장에 글, 오른쪽 장에 그림을 놓고 좁은 화면에서는 위아래로 쌓는다. */
export function NotebookSpread({
  sceneTone,
  scene,
  className,
  children,
  ...props
}: NotebookSpreadProps) {
  return (
    <SketchCard
      data-slot="notebook-spread"
      className={cn('grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]', className)}
      {...props}
    >
      <CrayonPreload />
      <VStack
        align="start"
        justify="center"
        className="relative min-w-0 px-inset py-[clamp(1.75rem,3.6vw,3.25rem)] lg:pr-16"
      >
        {children}
      </VStack>
      <Box
        className={cn(
          crayonToneVariants({ tone: sceneTone }),
          'relative min-w-0 overflow-hidden rounded-b-[1.6rem] lg:rounded-l-none lg:rounded-r-[1.6rem]',
        )}
      >
        {scene}
      </Box>
      <Box
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 left-[calc(55.556%-30px)] z-3 hidden w-[60px] sketch-spiral lg:block"
      />
    </SketchCard>
  );
}
