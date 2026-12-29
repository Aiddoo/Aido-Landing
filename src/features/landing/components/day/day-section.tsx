import { Crown } from 'lucide-react';

import { HOME_PHONE_SIZES, HomeScreen, HomeWidget } from '@/components/media/device-screen';
import { Circled } from '@/components/sketch/circled';
import { Doodle } from '@/components/sketch/doodle';
import { PawStamp } from '@/components/sketch/paw-stamp';
import { StickyNote } from '@/components/sketch/sticky-note';
import { Box, HStack, ReadableContent } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { HomeGuideLink } from '../home-guide-link';
import { AiExamplePicker } from './ai-example-picker';
import { DayScene } from './day-scene';
import { NudgeDemo } from './nudge-demo';

export function DaySection({ locale }: { locale: Locale }) {
  const { day } = getMessages(locale).home;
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
        <MorningScene locale={locale} />
        <NoonScene locale={locale} />
        <AfternoonScene locale={locale} />
        <EveningScene locale={locale} />
        <NightScene locale={locale} />
      </Box>
      <Box aria-hidden="true" className="torn-top bg-background" />
    </section>
  );
}

function CircledTitle({ text, word }: { text: string; word: string }) {
  const start = text.indexOf(word);
  if (start < 0) return text;
  const before = text.slice(0, start);
  const after = text.slice(start + word.length);
  return (
    <>
      {before}
      <Circled>{word}</Circled>
      {after}
    </>
  );
}

function MorningScene({ locale }: { locale: Locale }) {
  const { morning } = getMessages(locale).home.day;
  return (
    <DayScene
      tone="yellow"
      content={morning}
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
          <StickyNote className="absolute bottom-3 left-0 z-3 -rotate-4">{morning.note}</StickyNote>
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
  );
}

function NoonScene({ locale }: { locale: Locale }) {
  const { noon } = getMessages(locale).home.day;
  return (
    <DayScene
      tone="blue"
      content={noon}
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
  );
}

function AfternoonScene({ locale }: { locale: Locale }) {
  const { afternoon } = getMessages(locale).home.day;
  return (
    <DayScene
      tone="pink"
      content={afternoon}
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
  );
}

function EveningScene({ locale }: { locale: Locale }) {
  const { evening } = getMessages(locale).home.day;
  return (
    <DayScene
      tone="purple"
      content={evening}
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
            sizes={HOME_PHONE_SIZES}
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
  );
}

function NightScene({ locale }: { locale: Locale }) {
  const { night } = getMessages(locale).home.day;
  return (
    <DayScene
      tone="night"
      content={night}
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
  );
}
