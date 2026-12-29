import { PawBoard, examplePawBoard } from '@/components/marketing/paw-board';
import type { CrayonTone } from '@/components/sketch/crayon-tone';
import { SketchCard } from '@/components/sketch/sketch-card';
import { buttonVariants } from '@/components/ui/button-variants';
import { HStack, ReadableContent, VStack } from '@/components/ui/layout';
import { GuideLink } from '@/features/feature-guides/components/guide-link';
import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { FeatureGuidePolicy } from '@/features/feature-guides/domains/feature-guide.model';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export function InviteSection({ locale }: { locale: Locale }) {
  const { invite } = getMessages(locale).home;
  const { stamped, capacity } = examplePawBoard;
  const boardSummary = invite.boardSummary
    .replace('{stamped}', String(stamped))
    .replace('{capacity}', String(capacity));
  return (
    <ReadableContent gutter="card">
      <SketchCard
        render={<section aria-labelledby="invite-title" />}
        className="grid items-center gap-x-[clamp(2.25rem,6vw,5.5rem)] gap-y-9 px-inset py-[clamp(2.5rem,4.6vw,4.125rem)] lg:grid-cols-2"
      >
        <VStack align="start" gap={5}>
          <h2 id="invite-title" className="text-display-md">
            {invite.title}
          </h2>
          <p className="text-muted-foreground">{invite.description}</p>
          <dl className="grid w-full gap-3">
            <InviteReward
              tone="blue"
              who={invite.friendLabel}
              when={invite.friendWhen}
              reward={invite.friendReward}
            />
            <InviteReward
              tone="yellow"
              who={invite.myLabel}
              when={invite.myWhen}
              reward={invite.myReward}
            />
          </dl>
          <p className="text-caption text-muted-foreground">{invite.conditionNote}</p>
          <GuideLink
            locale={locale}
            guide={FeatureGuidePolicy.requireBySlug(featureGuides, 'friend-invite')}
            placement="home_guides"
            className={buttonVariants({ variant: 'outline' })}
          >
            {invite.guideLink}
          </GuideLink>
        </VStack>
        <SketchCard className="bg-background px-6 py-6 sm:px-7">
          <HStack align="baseline" justify="between" gap={3} className="mb-4">
            <p className="font-display text-display-sm font-bold">{invite.boardTitle}</p>
            <p aria-hidden="true" className="text-caption font-semibold">
              {stamped} / {capacity}
            </p>
          </HStack>
          <PawBoard label={boardSummary} />
          <p className="mt-4 text-caption">{invite.boardHint}</p>
        </SketchCard>
      </SketchCard>
    </ReadableContent>
  );
}

interface InviteRewardProps {
  tone: CrayonTone;
  who: string;
  when: string;
  reward: string;
}

function InviteReward({ tone, who, when, reward }: InviteRewardProps) {
  return (
    <SketchCard tone={tone} className="px-5 py-3.5 sketch-frame-sm">
      <dt className="text-label">
        <b className="mr-2.5">{who}</b>
        {when}
      </dt>
      <dd className="mt-1 font-display text-[1.5625rem] leading-tight font-bold">{reward}</dd>
    </SketchCard>
  );
}
