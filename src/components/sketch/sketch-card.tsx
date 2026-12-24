import { Box, type BoxProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

import { type CrayonTone, crayonToneVariants } from './crayon-tone';

export type SketchCardProps = BoxProps & { tone?: CrayonTone };

/** 연필로 테두리를 두른 종이 한 장. 안쪽 여백과 배치는 쓰는 쪽이 정한다. */
export function SketchCard({ tone = 'paper', className, ...props }: SketchCardProps) {
  return (
    <Box
      data-slot="sketch-card"
      data-tone={tone}
      className={cn(crayonToneVariants({ tone }), 'sketch-frame min-w-0', className)}
      {...props}
    />
  );
}
