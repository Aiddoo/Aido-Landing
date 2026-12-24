'use client';

import { type ReactNode, useState } from 'react';

import { Doodle } from '@/components/sketch/doodle';
import { PawStamp } from '@/components/sketch/paw-stamp';
import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/layout';
import type { MessageCatalog } from '@/i18n/messages';

const boxClass =
  'sketch-button mt-[0.08em] size-[0.92em] min-h-0 shrink-0 rounded-[0.25em] text-[1em] [border-image-width:0.32em]';

export interface DoneTitleProps {
  content: Pick<
    MessageCatalog['home']['hero'],
    'titleLead' | 'titleTail' | 'stampAction' | 'stampLabel'
  >;
}

/** 할 일 두 줄로 적은 첫 화면 제목. 둘째 줄을 누르면 발도장이 찍히고 지워진다. */
export function DoneTitle({ content }: DoneTitleProps) {
  const [done, setDone] = useState(true);
  return (
    <>
      <h1 aria-label={`${content.titleLead} ${content.titleTail}`} className="text-display-xl">
        <TitleLine box={<span aria-hidden="true" className={`${boxClass} -rotate-2 bg-card`} />}>
          {content.titleLead}
        </TitleLine>
        <TitleLine
          box={
            <Button
              variant="ghost"
              aria-label={content.stampAction}
              aria-pressed={done}
              onClick={() => setDone(!done)}
              className={`${boxClass} rotate-2 p-0 text-white hover:bg-brand aria-pressed:bg-brand`}
            >
              {done && <Doodle name="paw" className="size-[68%]" />}
            </Button>
          }
        >
          {content.titleTail}
        </TitleLine>
      </h1>
      {done && (
        <PawStamp
          aria-hidden="true"
          label={content.stampLabel}
          className="absolute right-4 bottom-24 animate-stamp text-[0.93rem] sm:right-8 lg:top-10 lg:right-16 lg:bottom-auto lg:text-[1.34rem]"
        />
      )}
    </>
  );
}

function TitleLine({ box, children }: { box: ReactNode; children: string }) {
  return (
    <HStack render={<span />} align="start" className="gap-[0.24em] not-first:mt-[0.24em]">
      {box}
      <span className="min-w-0">{children}</span>
    </HStack>
  );
}
