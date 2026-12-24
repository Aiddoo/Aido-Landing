import { Section } from '@/components/layout/section';
import { PawBoard } from '@/components/marketing/paw-board';
import { PawCheckList } from '@/components/marketing/paw-check-list';
import { TextLink } from '@/components/navigation/text-link';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Grid, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

const STAMPED_PAWS = 5;

/** 누가 언제 무엇을 받는지와 지켜야 할 조건 */
export function FriendInviteRewardsSection({ locale }: { locale: Locale }) {
  const labels = getMessages(locale).featureGuides;
  const { rewards } = labels.guides['friend-invite'];
  return (
    <Section title={labels.rewardsTitle}>
      <Grid render={<ul />} columns={2} className="gap-7">
        {rewards.items.map((item, index) => (
          <SketchCard
            key={item.who}
            render={<li />}
            tone={index === 0 ? 'blue' : 'yellow'}
            className="flex flex-col gap-2.5 px-7 py-7 sm:px-8"
          >
            <p className="font-bold">
              {item.who} · {item.when}
            </p>
            <p className="font-display text-display-md font-bold">{item.reward}</p>
            <p className="text-label">{item.condition}</p>
          </SketchCard>
        ))}
      </Grid>
      <Grid align="center" className="mt-3 gap-x-12 gap-y-9 md:grid-cols-[20rem_minmax(0,1fr)]">
        <SketchCard className="mx-auto w-full max-w-80 p-6">
          <PawBoard stamped={STAMPED_PAWS} label={labels.pawBoardLabel} />
        </SketchCard>
        <VStack align="start" gap={4}>
          <h3 className="font-display text-display-sm">{labels.rewardsLimitsTitle}</h3>
          <PawCheckList items={rewards.limits} />
          <p className="text-caption text-muted-foreground">{rewards.termsNote}</p>
          <TextLink locale={locale} path="/terms">
            {rewards.termsLink}
          </TextLink>
        </VStack>
      </Grid>
    </Section>
  );
}
