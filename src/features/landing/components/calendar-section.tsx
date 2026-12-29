import { CatFigure } from '@/components/marketing/cat-figure';
import { HOME_PHONE_SIZES, HomeScreen } from '@/components/media/device-screen';
import { ScreenFigure } from '@/components/media/screen-figure';
import { TextLink } from '@/components/navigation/text-link';
import { SketchCard } from '@/components/sketch/sketch-card';
import { HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { type PublicPath } from '@/lib/public-routes';

import { HomeGuideLink } from './home-guide-link';

export function CalendarSection({
  locale,
  releasePath,
}: {
  locale: Locale;
  releasePath: PublicPath;
}) {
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
            <TextLink locale={locale} path={releasePath}>
              {calendar.releaseLink}
            </TextLink>
          </HStack>
          <CatFigure pose="yarn" sizes="200px" className="mt-4 hidden w-50 lg:block" />
        </VStack>
        <HStack justify="center" align="start" className="gap-4 sm:gap-10">
          <ScreenFigure caption={week.label} className="w-full max-w-65 -rotate-2">
            <HomeScreen
              locale={locale}
              screen="today"
              alt={week.screenAlt}
              sizes={HOME_PHONE_SIZES}
            />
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
