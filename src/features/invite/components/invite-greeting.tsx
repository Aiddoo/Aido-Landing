'use client';

import { useSuspenseQuery } from '@tanstack/react-query';
import Image from 'next/image';
import type { ReactNode } from 'react';

import { CatFigure } from '@/components/marketing/cat-figure';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Tape } from '@/components/sketch/tape';
import { Button } from '@/components/ui/button';
import { Box, VStack } from '@/components/ui/layout';
import type { MessageCatalog } from '@/i18n/messages';

import { type InviteCode, type InviteFailure, InvitePolicy } from '../domains/invite.model';
import { getInvitePreviewQueryOptions, inviteQueryKeys } from '../queries/invite-queries';
import { InviteQueryBoundary } from './invite-query-boundary';

const AVATAR_SIZE = 128;

export interface InviteGreetingProps {
  labels: MessageCatalog['invite'];
  /** 형식이 틀린 링크는 null이고 조회하지 않는다. */
  code: InviteCode | null;
}

/** 초대한 친구의 이름과 고양이. 링크를 쓸 수 없으면 그 이유와 다음 행동으로 바뀐다. */
export function InviteGreeting({ labels, code }: InviteGreetingProps) {
  if (code === null) return <InviteGreeting.Error labels={labels} failure="invalidCode" />;
  return (
    <InviteQueryBoundary
      queryKey={inviteQueryKeys.preview(code)}
      pendingFallback={<InviteGreeting.Loading labels={labels} />}
      rejectedFallback={({ resetErrorBoundary }) => (
        <InviteGreeting.Error
          labels={labels}
          failure="renderError"
          onRetry={() => resetErrorBoundary()}
        />
      )}
    >
      <InviteGreeting.Contents labels={labels} code={code} />
    </InviteQueryBoundary>
  );
}

InviteGreeting.Contents = function Contents({
  labels,
  code,
}: {
  labels: InviteGreetingProps['labels'];
  code: InviteCode;
}) {
  const { data: preview } = useSuspenseQuery(getInvitePreviewQueryOptions(code));
  if (preview.status === 'failed')
    return <InviteGreeting.Error labels={labels} failure={preview.failure} />;
  const { inviter } = preview;
  return (
    <GreetingCard
      title={InvitePolicy.fillInviterName(inviter, labels.titleTemplate, labels.titleFallback)}
      description={labels.lead}
    >
      <CatPhoto
        src={InvitePolicy.inviterCat(inviter)}
        alt={InvitePolicy.fillInviterName(
          inviter,
          labels.avatarAltTemplate,
          labels.avatarAltFallback,
        )}
        name={inviter.name}
      />
      <CatFigure pose="hi" sizes="(min-width: 640px) 320px, 58vw" className={figureClass} />
    </GreetingCard>
  );
};

InviteGreeting.Loading = function Loading({ labels }: { labels: InviteGreetingProps['labels'] }) {
  return (
    <GreetingCard
      title={
        <>
          <span className="sr-only">{labels.loadingLabel}</span>
          <span aria-hidden="true" className="flex animate-pulse flex-col gap-[0.35em]">
            <span className="h-[0.8em] w-[88%] rounded-full bg-foreground/15" />
            <span className="h-[0.8em] w-[52%] rounded-full bg-foreground/15" />
          </span>
        </>
      }
      description={labels.lead}
    >
      <CatPhoto src={InvitePolicy.inviterCat(null)} alt="" name={null} />
      <CatFigure pose="hi" sizes="(min-width: 640px) 320px, 58vw" className={figureClass} />
    </GreetingCard>
  );
};

InviteGreeting.Error = function Error({
  labels,
  failure,
  onRetry,
}: {
  labels: InviteGreetingProps['labels'];
  failure: InviteFailure;
  onRetry?: () => void;
}) {
  const { title, description } = labels.errors[failure];
  return (
    <GreetingCard
      tone="pink"
      title={title}
      description={description}
      action={
        onRetry && (
          <Button variant="outline" onClick={onRetry}>
            {labels.retry}
          </Button>
        )
      }
    >
      <CatFigure pose="note" sizes="(min-width: 640px) 320px, 58vw" className={figureClass} />
    </GreetingCard>
  );
};

const figureClass = 'absolute right-[2%] bottom-0 w-[min(20rem,58%)]';

interface GreetingCardProps {
  tone?: 'blue' | 'pink';
  title: ReactNode;
  description: string;
  action?: ReactNode;
  /** 카드 아래쪽에 absolute로 놓는 고양이 */
  children: ReactNode;
}

/** 최소 높이를 정해 로딩·완료·오류가 바뀌어도 아래 내용이 움직이지 않게 한다. */
function GreetingCard({ tone = 'blue', title, description, action, children }: GreetingCardProps) {
  return (
    <SketchCard
      tone={tone}
      render={<section aria-labelledby="invite-title" />}
      className="flex min-h-135 flex-col px-inset pt-[clamp(1.75rem,4vw,3.5rem)] lg:min-h-165"
    >
      <VStack align="start" gap={4}>
        <h1
          id="invite-title"
          className="line-clamp-4 min-h-[2.28em] w-full text-display-lg wrap-anywhere"
        >
          {title}
        </h1>
        <p className="max-w-xl text-body-lg">{description}</p>
        {action}
      </VStack>
      <Box className="relative mt-auto h-72 lg:h-84">{children}</Box>
    </SketchCard>
  );
}

interface CatPhotoProps {
  src: string;
  alt: string;
  name: string | null;
}

/** 친구가 앱에서 고른 프로필 고양이 */
function CatPhoto({ src, alt, name }: CatPhotoProps) {
  return (
    <SketchCard className="absolute bottom-14 left-0 z-3 w-36 -rotate-4 p-3 sketch-frame-sm sm:w-41">
      <Tape />
      <Image
        key={src}
        src={src}
        alt={alt}
        width={AVATAR_SIZE}
        height={AVATAR_SIZE}
        sizes={`${AVATAR_SIZE}px`}
        preload
        fetchPriority="high"
        className="aspect-square w-full rounded-md object-cover"
      />
      <p className="h-8 truncate pt-1.5 text-center font-display text-title leading-snug font-bold">
        {name}
      </p>
    </SketchCard>
  );
}
