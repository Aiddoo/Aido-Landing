import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

import { type LayoutElementProps, renderLayoutElement } from './render-layout-element';

const gridVariants = cva('grid', {
  variants: {
    // 가장 넓은 화면의 열 수. 좁은 화면에서는 읽기 좋게 줄인다.
    columns: {
      2: 'sm:grid-cols-2',
      3: 'sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-2 lg:grid-cols-4',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
    },
  },
});

export type GridProps = LayoutElementProps & VariantProps<typeof gridVariants>;

/** 자식을 격자로 놓는다. 고르지 않은 열은 className으로 정한다. */
export function Grid({ render, ref, className, columns, align, ...props }: GridProps) {
  return renderLayoutElement('grid', render, {
    ...props,
    ref,
    className: cn(gridVariants({ columns, align }), className),
  });
}
