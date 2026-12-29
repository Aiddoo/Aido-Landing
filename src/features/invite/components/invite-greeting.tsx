import type { ReactNode } from 'react';

import { CatFigure } from '@/components/marketing/cat-figure';
import { getArtSource } from '@/components/media/image-source';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Tape } from '@/components/sketch/tape';
import { Button } from '@/components/ui/button';
import { Box, VStack } from '@/components/ui/layout';
import type { MessageCatalog } from '@/i18n/messages';

import { type InviteFailure, InvitePolicy, type InvitePreview } from '../domains/invite.model';

const AVATAR_SIZE = 128;

export interface InviteGreetingProps {
  labels: MessageCatalog['invite'];
  preview: InvitePreview | null;
}

export function InviteGreeting({ labels, preview }: InviteGreetingProps) {
  if (preview === null) return <InviteGreeting.Error labels={labels} failure="invalidCode" />;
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
}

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
  children: ReactNode;
}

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

function CatPhoto({ src, alt, name }: CatPhotoProps) {
  return (
    <SketchCard className="absolute bottom-14 left-0 z-3 w-36 -rotate-4 p-3 sketch-frame-sm sm:w-41">
      <Tape />
      <ResponsiveImage
        source={getArtSource(src)}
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
