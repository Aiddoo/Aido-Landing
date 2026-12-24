import { type ReactNode, useId } from 'react';

import { ReadableContent, type ReadableContentProps, VStack } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

export type SectionProps = Omit<ReadableContentProps, 'title' | 'render'> & {
  title: ReactNode;
  description?: ReactNode;
};

/** 제목 아래에 내용을 쌓는 본문 섹션 */
export function Section({ title, description, className, children, ...props }: SectionProps) {
  const titleId = useId();
  return (
    <ReadableContent
      render={<section aria-labelledby={titleId} />}
      className={cn('flex flex-col gap-7', className)}
      {...props}
    >
      <SectionHeading id={titleId} title={title} description={description} />
      {children}
    </ReadableContent>
  );
}

export type SplitLayoutProps = ReadableContentProps & {
  /** 넓은 화면의 왼쪽 열 */
  start: ReactNode;
};

/** 왼쪽에 제목이나 날짜, 오른쪽에 읽는 내용을 놓는 두 열. 좁은 화면에서는 위아래로 쌓는다. */
export function SplitLayout({ start, className, children, ...props }: SplitLayoutProps) {
  return (
    <ReadableContent
      className={cn(
        'grid items-start gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,51.75rem)]',
        className,
      )}
      {...props}
    >
      {start}
      <div className="min-w-0">{children}</div>
    </ReadableContent>
  );
}

export type SplitSectionProps = SectionProps & {
  /** 제목 아래에 붙는 링크나 그림 */
  aside?: ReactNode;
};

/** 넓은 화면에서 제목을 왼쪽, 내용을 오른쪽에 놓는 섹션. 표·FAQ처럼 길게 읽는 내용에 쓴다. */
export function SplitSection({ title, description, aside, ...props }: SplitSectionProps) {
  const titleId = useId();
  return (
    <SplitLayout
      render={<section aria-labelledby={titleId} />}
      start={
        <VStack align="start" gap={5}>
          <SectionHeading id={titleId} title={title} description={description} />
          {aside}
        </VStack>
      }
      {...props}
    />
  );
}

export interface SectionHeadingProps {
  id: string;
  title: ReactNode;
  description?: ReactNode;
}

export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <VStack gap={3}>
      <h2 id={id} className="text-display-md">
        {title}
      </h2>
      {description != null && (
        <p className="max-w-3xl text-pretty text-muted-foreground">{description}</p>
      )}
    </VStack>
  );
}
