import { times } from 'es-toolkit/compat';

import { Doodle } from '@/components/sketch/doodle';
import { Centered, Grid, type GridProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

export const examplePawBoard = { stamped: 5, capacity: 12 } as const;
const STAMP_TILTS = ['-rotate-8', 'rotate-5', '-rotate-4', 'rotate-9', '-rotate-6'];

export type PawBoardProps = Omit<GridProps, 'children' | 'columns'> & {
  label: string;
};

/** 친구를 초대하면 채워지는 12칸 발자국 판 */
export function PawBoard({ label, className, ...props }: PawBoardProps) {
  const { stamped, capacity } = examplePawBoard;
  return (
    <Grid role="img" aria-label={label} className={cn('grid-cols-4 gap-3', className)} {...props}>
      {times(capacity, (index) =>
        index < stamped ? (
          <Centered
            key={index}
            className={cn(
              'relative aspect-square text-white',
              STAMP_TILTS[index % STAMP_TILTS.length],
            )}
          >
            <span className="absolute inset-[13%] rounded-full bg-brand" />
            <span className="absolute inset-0 sketch-ring text-foreground" />
            <Doodle name="paw" className="relative size-1/2" />
          </Centered>
        ) : (
          <Centered key={index} className="relative aspect-square text-input">
            <span className="absolute inset-0 sketch-ring" />
            <Doodle name="paw" className="size-1/2" />
          </Centered>
        ),
      )}
    </Grid>
  );
}
