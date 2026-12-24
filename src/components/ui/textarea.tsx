import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'field-sizing-content min-h-16 w-full rounded-lg border border-input bg-card px-4 py-3 text-label text-foreground',
        className,
      )}
      {...props}
    />
  );
}
