import type { ReactNode } from 'react';

import { VStack, type VStackProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

export type CalendarLeafProps = Omit<VStackProps, 'title'> & {
  header: ReactNode;
  footer?: ReactNode;
};

/** 뜯어낸 달력 한 장. 가운데 큰 글자는 children, 크기는 쓰는 쪽이 정한다. */
export function CalendarLeaf({ header, footer, className, children, ...props }: CalendarLeafProps) {
  return (
    <VStack
      data-slot="calendar-leaf"
      className={cn('sketch-frame bg-card text-center text-foreground sketch-frame-sm', className)}
      {...props}
    >
      <span className="rounded-t-[1rem] bg-night px-3 py-1.5 text-caption font-bold text-night-foreground">
        {header}
      </span>
      <span className="px-[0.15em] pt-[0.14em] pb-[0.08em] font-display leading-none font-bold whitespace-nowrap">
        {children}
      </span>
      {footer != null && <span className="pb-3 text-micro text-muted-foreground">{footer}</span>}
    </VStack>
  );
}
