import { type ReactNode, useId } from 'react';

import type { CrayonTone } from '@/components/sketch/crayon-tone';
import { Doodle, type DoodleProps } from '@/components/sketch/doodle';
import { TornBand } from '@/components/sketch/torn-band';
import { Box, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { DaySceneContent } from '@/i18n/messages/home';
import { cn } from '@/lib/utils';

export interface DaySceneProps {
  tone: CrayonTone;
  content: DaySceneContent;
  /** 시각을 나타내는 그림. 좁은 화면에서는 이 그림만 남는다. */
  doodle: Pick<DoodleProps, 'name' | 'fill' | 'className'>;
  /** 넓은 화면에서만 보이는 배경 그림 */
  background?: ReactNode;
  /** 앱 화면 */
  visual: ReactNode;
  /** 화면을 글 왼쪽에 놓는다. */
  visualFirst?: boolean;
  links: ReactNode;
  children?: ReactNode;
}

/** 하루 중 한 장면. 시각, 이야기, 앱 화면을 한 줄로 놓는다. */
export function DayScene({
  tone,
  content: { time, moment, title, description },
  doodle,
  background,
  visual,
  visualFirst = false,
  links,
  children,
}: DaySceneProps) {
  const titleId = useId();
  return (
    <TornBand tone={tone} render={<section aria-labelledby={titleId} />} className="group/scene">
      <Box className="relative overflow-hidden">
        <Doodle {...doodle} className={cn('absolute top-7 right-5 w-24', doodle.className)} />
        {background && (
          <Box aria-hidden="true" className="absolute inset-0 hidden lg:block">
            {background}
          </Box>
        )}
        <ReadableContent className="relative grid items-center gap-x-[clamp(1.5rem,4vw,3.75rem)] pt-10 md:grid-cols-2 lg:min-h-142 lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] lg:pt-0">
          <HStack
            align="baseline"
            wrap="wrap"
            className="gap-x-3 pr-28 pb-6 md:col-span-2 lg:relative lg:col-span-1 lg:flex-col lg:self-stretch lg:pt-14 lg:pr-0 lg:after:absolute lg:after:top-37 lg:after:-bottom-10 lg:after:left-10 lg:after:border-l-4 lg:after:border-dashed lg:after:border-current/40 group-last/scene:lg:after:hidden"
          >
            <span className="font-display text-display-md leading-tight font-bold whitespace-nowrap">
              {time}
            </span>
            <span className="font-semibold">{moment}</span>
          </HStack>
          <VStack
            align="start"
            gap={4}
            className={cn('pb-10 lg:py-14', visualFirst && 'md:order-last')}
          >
            <h3 id={titleId} className="font-display text-display-md">
              {title}
            </h3>
            <p className="max-w-lg opacity-85">{description}</p>
            {children}
            <HStack wrap="wrap" className="gap-x-6 gap-y-1.5">
              {links}
            </HStack>
          </VStack>
          <Box className="relative h-120 self-end lg:h-125">{visual}</Box>
        </ReadableContent>
      </Box>
    </TornBand>
  );
}
