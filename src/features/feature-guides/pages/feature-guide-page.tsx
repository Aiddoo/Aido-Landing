import { zip } from 'es-toolkit';
import { match } from 'ts-pattern';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SplitSection } from '@/components/layout/section';
import { UpdatedAt } from '@/components/layout/updated-at';
import { FaqSection } from '@/components/marketing/faq-section';
import { PawCheckList } from '@/components/marketing/paw-check-list';
import { ScreenFigure } from '@/components/media/screen-figure';
import { WebPageData } from '@/components/seo/web-page-data';
import { SketchCard } from '@/components/sketch/sketch-card';
import { StepNumber } from '@/components/sketch/step-number';
import { Tape } from '@/components/sketch/tape';
import { Grid, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { cn } from '@/lib/utils';

import { CommentStorySection } from '../components/comment-story-section';
import { FriendInviteRewardsSection } from '../components/friend-invite-rewards-section';
import { groupTones } from '../components/group-tones';
import { GuideIcon } from '../components/guide-icon';
import { GuideLink } from '../components/guide-link';
import { GuideScene } from '../components/guide-scene';
import { GuideScreen } from '../components/guide-screen';
import { PremiumComparisonSection } from '../components/premium-comparison-section';
import { WeatherSections } from '../components/weather-sections';
import { type FeatureGuide, featureGuides } from '../data/feature-guides';

export interface FeatureGuidePageProps {
  locale: Locale;
  guide: FeatureGuide;
}

export function FeatureGuidePage({ locale, guide }: FeatureGuidePageProps) {
  const labels = getMessages(locale).featureGuides;
  const content = labels.guides[guide.slug];
  return (
    <MarketingLayout locale={locale} path={guide.path}>
      <WebPageData
        locale={locale}
        path={guide.path}
        name={content.title}
        description={content.summary}
        dateModified={guide.updatedAt}
      />
      <PageHero
        locale={locale}
        path={guide.path}
        parents={[{ label: labels.breadcrumbLabel, path: '/features' }]}
        currentLabel={content.label}
        title={content.title}
        description={content.summary}
        sceneTone={groupTones[guide.group]}
        scene={<GuideScene locale={locale} guide={guide} />}
      >
        <UpdatedAt locale={locale} label={labels.updatedLabel} date={guide.updatedAt} />
      </PageHero>
      <StepsSection locale={locale} guide={guide} />
      <ExampleSection locale={locale} guide={guide} />
      {match(guide.slug)
        .with('friend-invite', () => <FriendInviteRewardsSection locale={locale} />)
        .with('comments', () => <CommentStorySection locale={locale} />)
        .with('weather', () => <WeatherSections locale={locale} />)
        .with('premium', () => <PremiumComparisonSection locale={locale} />)
        .otherwise(() => null)}
      {'plans' in content && <PlansSection locale={locale} plans={content.plans} />}
      <DetailsSection locale={locale} guide={guide} />
      <FaqSection locale={locale} title={labels.faqTitle} items={content.faq} />
      <RelatedGuidesSection locale={locale} guide={guide} />
    </MarketingLayout>
  );
}

function StepsSection({ locale, guide }: FeatureGuidePageProps) {
  const labels = getMessages(locale).featureGuides;
  const { steps } = labels.guides[guide.slug];
  return (
    <Section title={labels.stepsTitle}>
      <Grid
        render={<ol />}
        className={cn(
          'gap-x-10 gap-y-8 sm:grid-cols-2',
          steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
        )}
      >
        {steps.map((step, index) => (
          <VStack key={step.title} render={<li />} gap={2}>
            <StepNumber>{index + 1}</StepNumber>
            <h3 className="mt-1 text-title">{step.title}</h3>
            <p className="text-muted-foreground">{step.body}</p>
          </VStack>
        ))}
      </Grid>
    </Section>
  );
}

const SCREEN_TILTS = ['-rotate-2', 'rotate-2', '-rotate-1'];

/** 예시를 적은 쪽지와 머리에 쓰지 않은 나머지 화면 */
function ExampleSection({ locale, guide }: FeatureGuidePageProps) {
  const labels = getMessages(locale).featureGuides;
  const { example, screens } = labels.guides[guide.slug];
  const [, ...remainingScreens] = guide.screens;
  const [, ...remainingTexts] = screens;
  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="lavender"
        render={<section aria-labelledby="example-title" />}
        className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 px-inset py-[clamp(2rem,3.6vw,3.125rem)]"
      >
        <SketchCard className="flex max-w-2xl flex-[1_1_22rem] -rotate-[0.8deg] flex-col gap-4 px-6 py-8 sm:px-8">
          <Tape />
          <h2 id="example-title" className="text-display-sm">
            {labels.exampleTitle}
          </h2>
          <p className="text-muted-foreground">{example.introduction}</p>
          <PawCheckList items={example.items} />
          <p className="text-caption text-muted-foreground">{example.note}</p>
        </SketchCard>
        <HStack
          render={<ul aria-label={labels.screenNote} />}
          justify="center"
          className="flex-[1.2_1_18rem] gap-3 sm:gap-7"
        >
          {zip(remainingScreens, remainingTexts).map(([screen, text], index) => (
            <li key={screen} className="max-w-56 min-w-0 flex-1">
              <ScreenFigure caption={text.caption}>
                <GuideScreen
                  locale={locale}
                  screen={screen}
                  alt={text.alt}
                  sizes="(min-width: 640px) 224px, 45vw"
                  className={SCREEN_TILTS[index % SCREEN_TILTS.length]}
                />
              </ScreenFigure>
            </li>
          ))}
        </HStack>
      </SketchCard>
    </ReadableContent>
  );
}

interface PlansSectionProps {
  locale: Locale;
  plans: { free: string; premium: string };
}

function PlansSection({ locale, plans }: PlansSectionProps) {
  const labels = getMessages(locale).featureGuides;
  return (
    <Section title={labels.plansTitle}>
      <VStack gap={4}>
        <Grid render={<dl />} columns={2} className="gap-7">
          <SketchCard className="px-7 pt-6 pb-7">
            <dt className="font-display text-display-sm font-bold">{labels.freeLabel}</dt>
            <dd className="mt-2">{plans.free}</dd>
          </SketchCard>
          <SketchCard tone="yellow" className="px-7 pt-6 pb-7">
            <dt className="font-display text-display-sm font-bold">{labels.premiumLabel}</dt>
            <dd className="mt-2">{plans.premium}</dd>
          </SketchCard>
        </Grid>
        <p className="text-caption text-muted-foreground">{labels.plansNote}</p>
      </VStack>
    </Section>
  );
}

function DetailsSection({ locale, guide }: FeatureGuidePageProps) {
  const { details } = getMessages(locale).featureGuides.guides[guide.slug];
  return (
    <ReadableContent>
      <Grid columns={3} className="gap-x-10 gap-y-8">
        {details.map((detail) => (
          <VStack key={detail.title} render={<section />} gap={2}>
            <h2 className="text-display-sm">{detail.title}</h2>
            <p className="text-muted-foreground">{detail.body}</p>
          </VStack>
        ))}
      </Grid>
    </ReadableContent>
  );
}

function RelatedGuidesSection({ locale, guide }: FeatureGuidePageProps) {
  const labels = getMessages(locale).featureGuides;
  return (
    <SplitSection title={labels.relatedTitle} description={labels.relatedDescription}>
      <Grid render={<ul />} className="grid-cols-2 gap-x-4 sm:grid-cols-3">
        {featureGuides
          .filter((item) => item.slug !== guide.slug)
          .map((item) => (
            <li key={item.slug}>
              <GuideLink
                locale={locale}
                guide={item}
                placement="related_guides"
                className="inline-flex min-h-13 items-center gap-3 font-semibold underline-offset-4 hover:text-brand-deep hover:underline"
              >
                <GuideIcon slug={item.slug} className="size-5 shrink-0" />
                {labels.guides[item.slug].label}
              </GuideLink>
            </li>
          ))}
      </Grid>
    </SplitSection>
  );
}
