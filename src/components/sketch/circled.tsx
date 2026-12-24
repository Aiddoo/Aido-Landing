import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** 제목의 낱말 하나에 색연필로 두른 동그라미 */
export function Circled({ className, children, ...props }: ComponentProps<'span'>) {
  return (
    <span className={cn('relative inline-block whitespace-nowrap', className)} {...props}>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[10%] -inset-y-[11%] sketch-loop"
      />
    </span>
  );
}
