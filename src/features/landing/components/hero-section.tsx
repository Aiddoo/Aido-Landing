import Link from 'next/link';

import { CatFigure } from '@/components/marketing/cat-figure';
import { StoreButtons } from '@/components/marketing/store-buttons';
import { HOME_PHONE_SIZES, HomeScreen } from '@/components/media/device-screen';
import { Doodle } from '@/components/sketch/doodle';
import { NotebookSpread } from '@/components/sketch/notebook-spread';
import { StickyNote } from '@/components/sketch/sticky-note';
import { buttonVariants } from '@/components/ui/button-variants';
import { Box, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath, type PublicPath } from '@/lib/public-routes';
import { getDownloadLinks } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { DoneTitle } from './done-title';

export function HeroSection({ locale, releasePath }: { locale: Locale; releasePath: PublicPath }) {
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
                sizes={HOME_PHONE_SIZES}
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
            href={localizedPath(locale, releasePath)}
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
