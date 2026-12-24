import { Box, type BoxProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

import { type CrayonTone, crayonToneVariants } from './crayon-tone';

export type TornBandProps = BoxProps & { tone: CrayonTone };

/** 화면 폭을 가득 채우는 색연필 띠. 위쪽 경계를 거칠게 칠해 앞 내용과 겹친다. */
export function TornBand({ tone, className, ...props }: TornBandProps) {
  return (
    <Box
      data-slot="torn-band"
      className={cn(crayonToneVariants({ tone }), 'torn-top', className)}
      {...props}
    />
  );
}
