import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

import { type LayoutElementProps, renderLayoutElement } from './render-layout-element';

const readableContentVariants = cva('mx-auto w-full max-w-site', {
  variants: {
    gutter: {
      // 화면 끝까지 닿는 카드
      card: 'px-gutter',
      // 카드 안쪽 글과 왼쪽 선을 맞춘 본문
      text: 'px-page',
    },
  },
  defaultVariants: { gutter: 'text' },
});

export type ReadableContentProps = LayoutElementProps &
  VariantProps<typeof readableContentVariants>;

/** 넓은 화면에서 내용을 가운데 최대 폭으로 모은다. 배경은 부모가 깐다. */
export function ReadableContent({
  render,
  ref,
  className,
  gutter,
  ...props
}: ReadableContentProps) {
  return renderLayoutElement('readable-content', render, {
    ...props,
    ref,
    className: cn(readableContentVariants({ gutter }), className),
  });
}
