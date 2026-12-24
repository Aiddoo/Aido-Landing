import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** 버전 옆 "최신"처럼 짧은 상태 표시 */
export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="badge"
      className={cn(
        'inline-flex w-fit shrink-0 items-center gap-1 rounded-sm bg-accent px-2 py-1 font-sans text-micro leading-none font-semibold whitespace-nowrap text-accent-foreground',
        className,
      )}
      {...props}
    />
  );
}
