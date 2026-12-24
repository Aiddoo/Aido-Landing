import type { ReactNode } from 'react';

import { VStack, type VStackProps } from '@/components/ui/layout';

export type ScreenFigureProps = Omit<VStackProps, 'render'> & {
  caption: ReactNode;
};

/** 앱 화면과 그 아래 손글씨 설명 */
export function ScreenFigure({ caption, children, ...props }: ScreenFigureProps) {
  return (
    <VStack render={<figure />} gap={4} {...props}>
      {children}
      <figcaption className="text-center font-display text-title leading-tight font-bold text-balance">
        {caption}
      </figcaption>
    </VStack>
  );
}
