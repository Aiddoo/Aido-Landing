import {
  AudioLines,
  Bell,
  CalendarArrowDown,
  CalendarDays,
  Cat,
  ChartColumn,
  ClipboardPaste,
  CloudSunRain,
  Crown,
  Gift,
  Highlighter,
  LayoutGrid,
  ListChecks,
  type LucideIcon,
  Mic,
  NotebookPen,
  Palette,
  Repeat,
  Search,
  SlidersHorizontal,
  Sparkles,
  TabletSmartphone,
  Tags,
  Undo2,
  UsersRound,
  Wrench,
} from 'lucide-react';

import { PawCheckList } from '@/components/marketing/paw-check-list';
import { ScreenFigure } from '@/components/media/screen-figure';
import type { CrayonTone } from '@/components/sketch/crayon-tone';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Badge } from '@/components/ui/badge';
import { Box, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import { GuideScreen } from '@/features/feature-guides/components/guide-screen';
import type { Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

import { releaseScreenFiles, type ReleaseScreenKey } from '../data/release-screens';
import {
  type HighlightComparison,
  type HighlightIcon,
  type HighlightScreen,
  type HighlightSection,
} from '../domains/release-highlight.model';
import { ReleaseScreen } from './release-screen';

interface HighlightSectionCardProps {
  locale: Locale;
  section: HighlightSection;
  tone: CrayonTone;
  /** 넓은 화면에서 앱 화면을 왼쪽에 둔다. */
  visualFirst: boolean;
}

export function HighlightSectionCard({
  locale,
  section,
  tone,
  visualFirst,
}: HighlightSectionCardProps) {
  const titleId = `${section.id}-title`;
  const Icon = sectionIcons[section.icon];
  const hasVisual = section.screens.length > 0 || section.comparison != null;
  const isStacked =
    section.screens.length >= FLOW_MIN_SCREENS ||
    section.screens.some((screen) => isWideScreen(screen.key));
  return (
    <ReadableContent gutter="card">
      <SketchCard
        id={section.id}
        tone={hasVisual ? tone : 'paper'}
        render={<section aria-labelledby={titleId} />}
        className={cn(
          'grid items-center gap-x-14 gap-y-9 px-inset py-[clamp(2rem,3.6vw,3.125rem)]',
          hasVisual && !isStacked && 'md:grid-cols-2',
        )}
      >
        <VStack align="start" gap={4} className="max-w-3xl">
          <Icon aria-hidden="true" className="size-8" />
          <h2 id={titleId} className="text-display-md">
            {section.title[locale]}
          </h2>
          <p>{section.body[locale]}</p>
          {section.points[locale].length > 0 && <PawCheckList items={section.points[locale]} />}
        </VStack>
        {hasVisual && (
          <Box className={cn('min-w-0', visualFirst && !isStacked && 'md:order-first')}>
            {section.comparison ? (
              <ScreenComparison locale={locale} comparison={section.comparison} />
            ) : (
              <SectionScreens locale={locale} screens={section.screens} />
            )}
          </Box>
        )}
      </SketchCard>
    </ReadableContent>
  );
}

/** 화면이 이만큼이면 나란한 예시가 아니라 이어지는 순서로 보여 준다. */
const FLOW_MIN_SCREENS = 3;

/** 폰보다 넓어 카드 한 줄을 다 쓰는 화면 */
function isWideScreen(key: ReleaseScreenKey) {
  const device = releaseScreenFiles[key];
  return device === 'duo-open' || device === 'ipad';
}

const sectionIcons: Record<HighlightIcon, LucideIcon> = {
  mic: Mic,
  'list-checks': ListChecks,
  'audio-lines': AudioLines,
  'notebook-pen': NotebookPen,
  repeat: Repeat,
  crown: Crown,
  tablet: TabletSmartphone,
  sparkles: Sparkles,
  chart: ChartColumn,
  gift: Gift,
  bell: Bell,
  wrench: Wrench,
  calendar: CalendarArrowDown,
  tags: Tags,
  sliders: SlidersHorizontal,
  undo: Undo2,
  highlighter: Highlighter,
  search: Search,
  clipboard: ClipboardPaste,
  palette: Palette,
  'calendar-days': CalendarDays,
  widgets: LayoutGrid,
  cat: Cat,
  friends: UsersRound,
  weather: CloudSunRain,
};

const SCREEN_TILTS = ['-rotate-2', 'rotate-2'];

interface SectionScreensProps {
  locale: Locale;
  screens: readonly HighlightScreen[];
}

/** 한 줄에 놓는 장수에 따라 달라지는 실제 표시 폭 */
function getScreenSizes(screenCount: number, isWide: boolean) {
  if (isWide) {
    return screenCount > 1
      ? '(min-width: 1360px) 600px, (min-width: 1024px) 44vw, 85vw'
      : '(min-width: 1024px) 896px, 90vw';
  }
  if (screenCount >= FLOW_MIN_SCREENS) {
    return '(min-width: 1280px) 288px, (min-width: 640px) 25vw, 53vw';
  }
  return screenCount > 1
    ? '(min-width: 1280px) 288px, (min-width: 1024px) 22vw, (min-width: 768px) 18vw, 41vw'
    : '300px';
}

/** 순서가 있는 화면은 번호를 붙이고, 좁은 화면에서는 옆으로 넘긴다. */
function SectionScreens({ locale, screens }: SectionScreensProps) {
  const isFlow = screens.length >= FLOW_MIN_SCREENS;
  return (
    <HStack
      render={isFlow ? <ol /> : <ul />}
      align="start"
      className={cn(
        'gap-4 sm:justify-center sm:gap-8',
        isFlow
          ? '-mx-inset snap-x snap-mandatory overflow-x-auto px-inset py-3 sm:mx-0 sm:overflow-visible sm:px-0 md:gap-14'
          : 'justify-center max-lg:has-[[data-wide]]:flex-wrap',
      )}
    >
      {screens.map((screen, index) => {
        const isWide = isWideScreen(screen.key);
        return (
          <Box
            key={screen.key}
            render={<li />}
            data-wide={isWide || undefined}
            className={cn(
              isWide ? 'w-full max-w-4xl min-w-0' : 'min-w-0 flex-1',
              !isWide && (screens.length === 1 ? 'max-w-80' : 'max-w-72'),
              isFlow && 'max-sm:w-[64%] max-sm:flex-none max-sm:snap-center',
            )}
          >
            <ScreenFigure
              caption={isFlow ? `${index + 1}. ${screen.caption[locale]}` : screen.caption[locale]}
            >
              <ReleaseScreen
                locale={locale}
                screen={screen.key}
                alt={screen.alt[locale]}
                sizes={getScreenSizes(screens.length, isWide)}
                className={isWide ? undefined : SCREEN_TILTS[index % SCREEN_TILTS.length]}
              />
            </ScreenFigure>
          </Box>
        );
      })}
    </HStack>
  );
}

interface ScreenComparisonProps {
  locale: Locale;
  comparison: HighlightComparison;
}

/** 이전 버전 화면과 새 화면을 나란히 보여 준다. */
function ScreenComparison({ locale, comparison: { before, after } }: ScreenComparisonProps) {
  return (
    <HStack render={<ul />} justify="center" align="start" className="gap-4 sm:gap-8">
      <li className="max-w-60 min-w-0 flex-1">
        <VStack render={<figure />} align="center" gap={4}>
          <GuideScreen
            locale={locale}
            screen={before.key}
            alt={before.alt[locale]}
            sizes="(min-width: 640px) 240px, 45vw"
            className="-rotate-2"
          />
          <figcaption>
            <Badge className="bg-card text-card-foreground">{before.label[locale]}</Badge>
          </figcaption>
        </VStack>
      </li>
      <li className="max-w-60 min-w-0 flex-1">
        <VStack render={<figure />} align="center" gap={4}>
          <ReleaseScreen
            locale={locale}
            screen={after.key}
            alt={after.alt[locale]}
            sizes="(min-width: 640px) 240px, 45vw"
            className="rotate-2"
          />
          <figcaption>
            <Badge className="bg-primary text-primary-foreground">{after.label[locale]}</Badge>
          </figcaption>
        </VStack>
      </li>
    </HStack>
  );
}
