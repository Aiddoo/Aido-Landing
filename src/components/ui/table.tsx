import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** 넓은 표는 이 상자 안에서만 가로로 움직인다. 키보드로도 움직일 수 있게 포커스를 받는다. */
export function Table({ className, ...props }: ComponentProps<'table'>) {
  return (
    <div data-slot="table" className="sketch-frame min-w-0 bg-card p-1.5">
      <div
        role="region"
        aria-label={props['aria-label']}
        tabIndex={0}
        className="overflow-x-auto rounded-[1.3rem]"
      >
        <table
          className={cn(
            'w-full table-fixed border-separate border-spacing-0 text-left text-label',
            className,
          )}
          {...props}
        />
      </div>
    </div>
  );
}

export function TableHeader(props: ComponentProps<'thead'>) {
  return <thead {...props} />;
}

export function TableBody(props: ComponentProps<'tbody'>) {
  return <tbody {...props} />;
}

export function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return <tr className={cn('group/row', className)} {...props} />;
}

const cellClass =
  'px-3 py-3 align-top break-words transition-colors group-hover/row:bg-accent/25 sm:px-4.5';

export function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return <th className={cn(cellClass, 'font-semibold', className)} {...props} />;
}

export function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return <td className={cn(cellClass, className)} {...props} />;
}
