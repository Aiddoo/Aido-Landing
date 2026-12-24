import type { ReactNode } from 'react';

import { Box } from '@/components/ui/layout';

import { CatFigure, type CatFigureProps } from './cat-figure';

export interface CatSceneProps extends Pick<CatFigureProps, 'pose'> {
  /** 고양이 뒤에 absolute로 놓는 그림 */
  children?: ReactNode;
}

/** 하위 페이지 머리의 오른쪽 그림. 고양이가 아래에서 고개를 내민다. */
export function CatScene({ pose, children }: CatSceneProps) {
  return (
    <Box className="relative h-64 lg:h-full lg:min-h-80">
      {children}
      <CatFigure
        pose={pose}
        sizes="290px"
        className="absolute -bottom-2.5 left-1/2 w-[min(18rem,60%)] -translate-x-1/2"
      />
    </Box>
  );
}
