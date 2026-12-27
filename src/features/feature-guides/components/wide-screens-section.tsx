import { zip } from 'es-toolkit';

import { SectionHeading } from '@/components/layout/section';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Grid, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { cn } from '@/lib/utils';

import type { FeatureGuide } from '../data/feature-guides';
import { GuideScreen } from './guide-screen';

interface WideScreensSectionProps {
  locale: Locale;
  guide: FeatureGuide;
}

/** 펼친 iPhone Duo와 iPad에서 찍은 화면. 넓은 화면 캡처가 있는 가이드에만 나온다. */
export function WideScreensSection({ locale, guide }: WideScreensSectionProps) {
  const labels = getMessages(locale).featureGuides;
  const content = labels.guides[guide.slug];
  if (!('wideScreens' in guide) || !content.wideScreens) {
    return null;
  }

  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="yellow"
        render={<section aria-labelledby="wide-screens-title" />}
        className="flex flex-col gap-8 px-inset py-[clamp(2rem,4vw,3.375rem)]"
      >
        <SectionHeading id="wide-screens-title" title={labels.wideScreensTitle} />
        <Grid
          render={<ul />}
          align="start"
          className={cn('gap-x-12 gap-y-9', guide.wideScreens.length > 1 && 'md:grid-cols-2')}
        >
          {zip([...guide.wideScreens], content.wideScreens).map(([screen, item]) => (
            <VStack key={screen} render={<li />} gap={4} className="mx-auto w-full max-w-4xl">
              <GuideScreen
                locale={locale}
                screen={screen}
                alt={item.alt}
                sizes={
                  guide.wideScreens.length > 1
                    ? '(min-width: 1360px) 600px, (min-width: 768px) 44vw, 82vw'
                    : '(min-width: 1024px) 896px, 88vw'
                }
              />
              <VStack gap={1}>
                <h3 className="text-title">{item.name}</h3>
                <p>{item.body}</p>
              </VStack>
            </VStack>
          ))}
        </Grid>
      </SketchCard>
    </ReadableContent>
  );
}
