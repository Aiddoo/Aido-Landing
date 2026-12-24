import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

import { type LayoutElementProps, renderLayoutElement } from './render-layout-element';

// gap은 Tailwind 간격 단계(1 = 4px)를 그대로 쓴다. section은 페이지의 큰 묶음 사이 간격이다.
const stackVariants = cva('flex', {
  variants: {
    direction: {
      row: 'flex-row',
      column: 'flex-col',
    },
    gap: {
      1: 'gap-1',
      2: 'gap-2',
      3: 'gap-3',
      4: 'gap-4',
      5: 'gap-5',
      6: 'gap-6',
      8: 'gap-8',
      10: 'gap-10',
      section: 'gap-section',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      baseline: 'items-baseline',
    },
    justify: {
      center: 'justify-center',
      between: 'justify-between',
    },
    wrap: {
      wrap: 'flex-wrap',
    },
  },
});

type StackProps = LayoutElementProps & VariantProps<typeof stackVariants>;

function Stack({
  render,
  ref,
  className,
  direction,
  gap,
  align,
  justify,
  wrap,
  ...props
}: StackProps) {
  return renderLayoutElement('stack', render, {
    ...props,
    ref,
    className: cn(stackVariants({ direction, gap, align, justify, wrap }), className),
  });
}

export type HStackProps = Omit<StackProps, 'direction'>;

/** 자식을 가로로 놓는다. */
export function HStack(props: HStackProps) {
  return <Stack direction="row" {...props} />;
}

export type VStackProps = Omit<StackProps, 'direction'>;

/** 자식을 세로로 쌓는다. */
export function VStack(props: VStackProps) {
  return <Stack direction="column" {...props} />;
}
