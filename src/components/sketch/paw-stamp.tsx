import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

import { Doodle } from './doodle';

export interface PawStampProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** 도장 아래쪽에 찍히는 글자 */
  label: string;
}

/** 할 일을 끝내면 찍히는 "참 잘했어요" 발도장. 크기는 글자 크기(em)로 정한다. */
export function PawStamp({ label, className, ...props }: PawStampProps) {
  return (
    <span
      data-slot="paw-stamp"
      className={cn(
        'relative inline-block size-[7em] shrink-0 text-stamp mix-blend-multiply dark:mix-blend-normal',
        className,
      )}
      {...props}
    >
      <Doodle name="stamp" className="size-full" />
      <span className="absolute inset-x-0 top-[62%] text-center font-display text-[0.88em] leading-none font-bold whitespace-nowrap">
        {label}
      </span>
    </span>
  );
}
