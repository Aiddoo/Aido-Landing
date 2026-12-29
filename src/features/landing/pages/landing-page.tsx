import { Crown } from 'lucide-react';
import Link from 'next/link';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { SplitSection } from '@/components/layout/section';
import { CatFigure } from '@/components/marketing/cat-figure';
import { ComparisonTable } from '@/components/marketing/comparison-table';
import { FaqSection } from '@/components/marketing/faq-section';
import { PawBoard } from '@/components/marketing/paw-board';
import { StoreButtons } from '@/components/marketing/store-buttons';
import { HomeScreen, HomeWidget } from '@/components/media/device-screen';
import { ScreenFigure } from '@/components/media/screen-figure';
import { TextLink } from '@/components/navigation/text-link';
import { Circled } from '@/components/sketch/circled';
import type { CrayonTone } from '@/components/sketch/crayon-tone';
import { Doodle } from '@/components/sketch/doodle';
import { NotebookSpread } from '@/components/sketch/notebook-spread';
import { PawStamp } from '@/components/sketch/paw-stamp';
import { SketchCard } from '@/components/sketch/sketch-card';
import { StickyNote } from '@/components/sketch/sticky-note';
import { buttonVariants } from '@/components/ui/button-variants';
import { Box, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import { GuideLink } from '@/features/feature-guides/components/guide-link';
import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { FeatureGuidePolicy } from '@/features/feature-guides/domains/feature-guide.model';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { ReleaseHighlightPolicy } from '@/features/updates/domains/release-highlight.model';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import { getDownloadLinks } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { AiExamplePicker } from '../components/ai-example-picker';
import { CatPicker } from '../components/cat-picker';
import { DayScene } from '../components/day-scene';
import { DoneTitle } from '../components/done-title';
import { HomeGuideLink } from '../components/home-guide-link';
import { MobileApplicationData } from '../components/mobile-application-data';
import { NudgeDemo } from '../components/nudge-demo';

const PHONE_SIZES = '(min-width: 1280px) 289px, 233px';
/** 첫 화면과 달력 소개가 알리는 업데이트 */
const FEATURED_RELEASE_PATH =
  ReleaseHighlightPolicy.findByVersion(releaseHighlights, '2.0.0')?.path ?? '/patch-notes';
const STAMPED_PAWS = 5;
const PREMIUM_PREVIEW_ROWS = 6;

export function LandingPage({ locale }: { locale: Locale }) {
  const { faq } = getMessages(locale);
  return (
    <>
      <MobileApplicationData locale={locale} />
      <MarketingLayout locale={locale} path="">
        <HeroSection locale={locale} />
        <DaySection locale={locale} />
        <CalendarSection locale={locale} />
        <DevicesSection locale={locale} />
        <InviteSection locale={locale} />
        <CatsSection locale={locale} />
        <PremiumSection locale={locale} />
        <FaqSection id="faq" locale={locale} title={faq.title} items={faq.items} />
      </MarketingLayout>
    </>
  );
}

interface SectionProps {
  locale: Locale;
}

function HeroSection({ locale }: SectionProps) {
  const { home, storeButtons } = getMessages(locale);
  const { hero } = home;
  return (
    <ReadableContent gutter="card">
      <NotebookSpread
        sceneTone="blue"
        scene={
          <Box className="h-150 lg:h-full lg:min-h-166">
            <Doodle name="sun" fill="yellow" className="absolute top-6 right-[7%] w-24 lg:w-32" />
            <Doodle name="cloud" className="absolute top-14 left-[7%] w-40 lg:w-54" />
            <Doodle name="cloud-small" className="absolute top-52 right-[5%] w-33" />
            <Doodle name="bird" className="absolute top-11 left-[46%] w-13" />
            <Hills />
            <Box className="absolute top-28 left-1/2 w-[clamp(15.6rem,21.5vw,19.4rem)] -translate-x-1/2 rotate-2 lg:top-20">
              <HomeScreen
                locale={locale}
                screen="today"
                alt={hero.screenAlt}
                sizes={PHONE_SIZES}
                preload
                fetchPriority="high"
              />
            </Box>
            <CatFigure
              pose="yarn"
              sizes="(min-width: 1024px) 212px, 150px"
              className="absolute bottom-3 left-[4%] w-[clamp(9rem,13.5vw,12.5rem)]"
            />
            <StickyNote
              tone="yellow"
              sender={{ cat: 'scottish_fold', name: hero.nudgeName }}
              className="absolute top-[47%] right-[4%] z-3 rotate-3"
            >
              {hero.nudgeText}
            </StickyNote>
          </Box>
        }
      >
        <VStack align="start" className="gap-7">
          <Link
            href={localizedPath(locale, FEATURED_RELEASE_PATH)}
            prefetch={false}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'max-w-full text-caption whitespace-normal',
            )}
          >
            {hero.release}
          </Link>
          <DoneTitle content={hero} />
          <p className="max-w-xl text-body-lg text-muted-foreground">{hero.description}</p>
          <VStack gap={3}>
            <StoreButtons
              content={storeButtons}
              placement="hero"
              links={getDownloadLinks(locale)}
            />
            <p className="max-w-60 text-caption text-muted-foreground sm:max-w-none">{hero.note}</p>
          </VStack>
          <HStack
            aria-hidden="true"
            align="end"
            className="absolute top-9 right-56 hidden -rotate-5 gap-1 font-display text-[1.6875rem] font-bold whitespace-nowrap xl:flex"
          >
            {hero.stampHint}
            <Doodle name="arrow" className="-mb-4 w-12 -scale-x-100 -rotate-14" />
          </HStack>
        </VStack>
      </NotebookSpread>
    </ReadableContent>
  );
}

function Hills() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 150"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-37.5 w-full"
    >
      <path
        d="M-4 44C60 28 130 26 210 40S390 32 480 19 570 26 604 33V154H-4Z"
        className="fill-crayon-mint stroke-foreground"
        strokeWidth="2.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function DaySection({ locale }: SectionProps) {
  const { day } = getMessages(locale).home;
  const { morning, noon, afternoon, evening, night } = day;
  return (
    <section aria-labelledby="day-title">
      <ReadableContent className="relative pb-15 text-center">
        <h2 id="day-title" className="text-display-lg">
          <CircledTitle text={day.titleLineOne} word={day.circledWord} />
          <br />
          <CircledTitle text={day.titleLineTwo} word={day.circledWord} />
        </h2>
        <Doodle
          name="clock"
          fill="orange"
          className="absolute top-0 left-[6%] hidden w-26 -rotate-9 lg:block"
        />
        <Doodle
          name="shoe"
          fill="blue"
          className="absolute top-6 right-[5%] hidden w-32 -rotate-6 lg:block"
        />
      </ReadableContent>
      <Box>
        <DayScene
          tone="yellow"
          time={morning.time}
          moment={morning.moment}
          title={morning.title}
          description={morning.description}
          doodle={{ name: 'sun', fill: 'orange', className: 'lg:right-[3%] lg:w-37' }}
          background={
            <Doodle name="cloud-small" className="absolute top-9 left-[45%] w-37 text-foreground" />
          }
          visual={
            <>
              <Box
                role="img"
                aria-label={morning.screenAlt}
                className="relative mx-auto h-full max-w-105"
              >
                <HomeWidget
                  locale={locale}
                  widget="calendar"
                  alt=""
                  sizes="(min-width: 640px) 244px, 52vw"
                  className="absolute top-4 left-0 w-[58%] -rotate-3 lg:top-2"
                />
                <HomeWidget
                  locale={locale}
                  widget="year"
                  alt=""
                  sizes="(min-width: 640px) 143px, 31vw"
                  className="absolute top-16 right-0 w-[34%] rotate-4"
                />
                <HomeWidget
                  locale={locale}
                  widget="today"
                  alt=""
                  sizes="320px"
                  className="absolute right-0 bottom-16 w-[76%] rotate-2"
                />
              </Box>
              <StickyNote className="absolute bottom-3 left-0 z-3 -rotate-4">
                {morning.note}
              </StickyNote>
            </>
          }
          links={
            <>
              <HomeGuideLink locale={locale} slug="widgets">
                {morning.widgetsLink}
              </HomeGuideLink>
              <HomeGuideLink locale={locale} slug="reminders">
                {morning.remindersLink}
              </HomeGuideLink>
              <HomeGuideLink locale={locale} slug="weather">
                {morning.weatherLink}
              </HomeGuideLink>
            </>
          }
        />
        <DayScene
          tone="blue"
          time={noon.time}
          moment={noon.moment}
          title={noon.title}
          description={noon.description}
          doodle={{ name: 'cloud-small', className: 'lg:hidden' }}
          background={
            <>
              <Doodle name="cloud-wide" className="absolute bottom-10 left-[14%] w-57" />
              <Doodle name="plane" className="absolute top-11 left-[44%] w-35" />
            </>
          }
          visualFirst
          visual={
            <Box className="relative mx-auto h-full max-w-115">
              <HomeScreen
                locale={locale}
                screen="speak"
                alt={noon.screenAlt}
                sizes="(min-width: 640px) 208px, 41vw"
                className="absolute top-2 left-0 z-1 w-[48.5%] -rotate-2"
              />
              <HomeScreen
                locale={locale}
                screen="split"
                alt={noon.splitAlt}
                sizes="(min-width: 640px) 208px, 41vw"
                className="absolute top-10 right-0 w-[48.5%] rotate-2"
              />
            </Box>
          }
          links={
            <>
              <HomeGuideLink locale={locale} slug="ai-todo">
                {noon.aiLink}
              </HomeGuideLink>
              <HomeGuideLink locale={locale} slug="recurring-todo">
                {noon.repeatLink}
              </HomeGuideLink>
              <HomeGuideLink locale={locale} slug="voice-notes">
                {noon.recordingLink}
              </HomeGuideLink>
            </>
          }
        >
          <AiExamplePicker
            title={noon.exampleTitle}
            label={noon.exampleLabel}
            examples={noon.examples}
          />
        </DayScene>
        <DayScene
          tone="pink"
          time={afternoon.time}
          moment={afternoon.moment}
          title={afternoon.title}
          description={afternoon.description}
          doodle={{ name: 'yarn', fill: 'purple', className: 'lg:top-10 lg:right-[4%] lg:w-30' }}
          background={<Doodle name="cloud-wide" className="absolute bottom-10 left-[3%] w-59" />}
          visual={
            <HStack justify="center" align="center" className="h-full gap-6 lg:gap-10">
              <NudgeDemo content={afternoon.nudge} className="shrink-0" />
              <HomeScreen
                locale={locale}
                screen="friend-feed"
                alt={afternoon.screenAlt}
                sizes="(min-width: 1024px) 209px, (min-width: 640px) 186px, 150px"
                className="w-40 shrink-0 rotate-2 sm:w-50 lg:w-56"
              />
            </HStack>
          }
          links={
            <>
              <HomeGuideLink locale={locale} slug="nudge">
                {afternoon.nudgeLink}
              </HomeGuideLink>
              <HomeGuideLink locale={locale} slug="shared-todo">
                {afternoon.shareLink}
              </HomeGuideLink>
            </>
          }
        />
        <DayScene
          tone="purple"
          time={evening.time}
          moment={evening.moment}
          title={evening.title}
          description={evening.description}
          doodle={{ name: 'cloud', fill: 'pink', className: 'lg:right-[4%] lg:w-50' }}
          background={
            <>
              <Doodle name="bird" className="absolute top-15 right-[25%] w-14" />
              <Doodle name="bird" className="absolute top-11 right-[21%] w-9" />
              <Doodle name="cup" fill="yellow" className="absolute right-[7%] bottom-11 w-22" />
            </>
          }
          visualFirst
          visual={
            <>
              <HomeScreen
                locale={locale}
                screen="comments"
                alt={evening.screenAlt}
                sizes={PHONE_SIZES}
                className="mx-auto w-65 -rotate-2"
              />
              <Doodle
                name="heart"
                fill="orange"
                className="absolute top-[22%] right-[2%] w-20 rotate-10 max-lg:hidden"
              />
              <Doodle
                name="heart"
                fill="pink"
                className="absolute top-[42%] right-0 w-12 -rotate-8 max-lg:hidden"
              />
            </>
          }
          links={
            <HomeGuideLink locale={locale} slug="comments">
              {evening.commentsLink}
            </HomeGuideLink>
          }
        />
        <DayScene
          tone="night"
          time={night.time}
          moment={night.moment}
          title={night.title}
          description={night.description}
          doodle={{ name: 'moon', fill: 'yellow', className: 'w-18 lg:right-[52%] lg:w-29' }}
          background={
            <>
              <Doodle name="star" fill="yellow" className="absolute top-[52%] left-[5%] w-7" />
              <Doodle name="star" fill="yellow" className="absolute top-11 left-[31%] w-5" />
              <Doodle name="star" fill="yellow" className="absolute bottom-11 left-[56%] w-6" />
              <Doodle name="star" fill="yellow" className="absolute top-15 right-[4%] w-8" />
            </>
          }
          visual={
            <>
              <HomeScreen
                locale={locale}
                screen="report"
                alt={night.screenAlt}
                sizes="(min-width: 1024px) 330px, 290px"
                className="mx-auto w-72 rotate-2 lg:w-80"
              />
              <PawStamp
                aria-hidden="true"
                label={getMessages(locale).home.hero.stampLabel}
                className="absolute right-0 bottom-6 z-3 -rotate-12 rounded-full bg-white text-[1.2rem] mix-blend-normal"
              />
            </>
          }
          links={
            <HomeGuideLink locale={locale} slug="ai-report">
              {night.reportLink}
            </HomeGuideLink>
          }
        >
          <HStack render={<p />} align="center" gap={2} className="font-semibold">
            <Crown aria-hidden="true" className="size-5" />
            {night.premiumNote}
          </HStack>
        </DayScene>
      </Box>
      <Box aria-hidden="true" className="torn-top bg-background" />
    </section>
  );
}

function CircledTitle({ text, word }: { text: string; word: string }) {
  const [before, after] = text.split(word);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <Circled>{word}</Circled>
      {after}
    </>
  );
}

function CalendarSection({ locale }: SectionProps) {
  const { calendar } = getMessages(locale).home;
  const { week, year } = calendar.views;
  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="purple"
        render={<section aria-labelledby="calendar-title" />}
        className="grid items-center gap-x-[clamp(2.25rem,6vw,5.5rem)] gap-y-9 px-inset py-[clamp(2.5rem,4.6vw,4.125rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
      >
        <VStack align="start" gap={5}>
          <h2 id="calendar-title" className="text-display-md">
            {calendar.title}
          </h2>
          <p className="max-w-lg">{calendar.description}</p>
          <HStack wrap="wrap" className="gap-x-6 gap-y-1.5">
            <HomeGuideLink locale={locale} slug="todo-calendar">
              {calendar.guideLink}
            </HomeGuideLink>
            <TextLink locale={locale} path={FEATURED_RELEASE_PATH}>
              {calendar.releaseLink}
            </TextLink>
          </HStack>
          <CatFigure pose="yarn" sizes="200px" className="mt-4 hidden w-50 lg:block" />
        </VStack>
        <HStack justify="center" align="start" className="gap-4 sm:gap-10">
          <ScreenFigure caption={week.label} className="w-full max-w-65 -rotate-2">
            <HomeScreen locale={locale} screen="today" alt={week.screenAlt} sizes={PHONE_SIZES} />
          </ScreenFigure>
          <ScreenFigure caption={year.label} className="mt-8 w-full max-w-65 rotate-2 sm:mt-12">
            <HomeScreen
              locale={locale}
              screen="calendar-year"
              alt={year.screenAlt}
              sizes="(min-width: 640px) 242px, 40vw"
            />
          </ScreenFigure>
        </HStack>
      </SketchCard>
    </ReadableContent>
  );
}

function InviteSection({ locale }: SectionProps) {
  const { invite } = getMessages(locale).home;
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
              {STAMPED_PAWS} / 12
            </p>
          </HStack>
          <PawBoard stamped={STAMPED_PAWS} label={invite.boardSummary} />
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

function CatsSection({ locale }: SectionProps) {
  const { cats } = getMessages(locale).home;
  return (
    <ReadableContent render={<section aria-labelledby="cats-title" />}>
      <CatPicker
        content={cats.picker}
        heading={
          <VStack gap={3}>
            <h2 id="cats-title" className="text-display-md">
              {cats.title}
            </h2>
            <p className="max-w-lg text-muted-foreground">{cats.description}</p>
          </VStack>
        }
        footnote={
          <VStack align="start" gap={2}>
            <p className="text-caption text-muted-foreground">{cats.premiumNote}</p>
            <HomeGuideLink locale={locale} slug="customize">
              {cats.guideLink}
            </HomeGuideLink>
          </VStack>
        }
      />
    </ReadableContent>
  );
}

function DevicesSection({ locale }: SectionProps) {
  const { devices } = getMessages(locale).home;
  const { iphone, android, foldable, tablet, mac } = devices.items;
  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="mint"
        render={<section aria-labelledby="devices-title" />}
        className="px-inset py-[clamp(2.5rem,4.6vw,4.125rem)]"
      >
        <VStack gap={3}>
          <h2 id="devices-title" className="text-display-md">
            {devices.title}
          </h2>
          <p className="max-w-2xl">{devices.description}</p>
        </VStack>
        <Box className="mt-9 grid items-end gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-7 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <HomeScreen
            locale={locale}
            screen="tablet"
            alt={devices.tabletAlt}
            sizes="(min-width: 1440px) 669px, (min-width: 768px) 47vw, 82vw"
          />
          <HomeScreen
            locale={locale}
            screen="duo-open"
            alt={devices.foldableAlt}
            sizes="(min-width: 1440px) 518px, (min-width: 768px) 36vw, 82vw"
          />
        </Box>
        <dl
          aria-label={devices.listLabel}
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-3 lg:grid-cols-5"
        >
          {[iphone, android, foldable, tablet, mac].map(({ name, requirement }) => (
            <Box key={name}>
              <dt className="font-bold">{name}</dt>
              <dd className="mt-1 text-label">{requirement}</dd>
            </Box>
          ))}
        </dl>
        <p className="mt-6 text-caption">{devices.note}</p>
      </SketchCard>
    </ReadableContent>
  );
}

function PremiumSection({ locale }: SectionProps) {
  const { featureGuides, home } = getMessages(locale);
  const { comparison } = featureGuides.guides.premium;
  const rows = comparison.rows.slice(0, PREMIUM_PREVIEW_ROWS);
  return (
    <SplitSection
      title={home.premium.title}
      description={home.premium.description}
      aside={
        <HomeGuideLink locale={locale} slug="premium">
          {home.premium.guideLink}
        </HomeGuideLink>
      }
    >
      <ComparisonTable
        locale={locale}
        caption={comparison.caption}
        labelHeader={comparison.featureLabel}
        columns={[featureGuides.freeLabel, featureGuides.premiumLabel]}
        highlightedColumn={1}
        groups={[rows.map((row) => ({ label: row.feature, values: [row.free, row.premium] }))]}
      />
    </SplitSection>
  );
}
