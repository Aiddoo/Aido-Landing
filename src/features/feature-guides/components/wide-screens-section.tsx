import { SectionHeading } from '@/components/layout/section';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Grid, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { cn } from '@/lib/utils';

import type { GuideScreens } from '../domains/feature-guide.model';
import { GuideScreen } from './guide-screen';

interface WideScreensSectionProps {
  locale: Locale;
  screens: GuideScreens['wide'];
}

/** 펼친 iPhone Duo와 iPad에서 찍은 화면. 넓은 화면 캡처가 있는 가이드에만 나온다. */
export function WideScreensSection({ locale, screens }: WideScreensSectionProps) {
  const labels = getMessages(locale).featureGuides;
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
          className={cn('gap-x-12 gap-y-9', screens.length > 1 && 'md:grid-cols-2')}
        >
          {screens.map(({ screen, alt, name, body }) => (
            <VStack key={screen} render={<li />} gap={4} className="mx-auto w-full max-w-4xl">
              <GuideScreen
                locale={locale}
                screen={screen}
                alt={alt}
                sizes={
                  screens.length > 1
                    ? '(min-width: 1360px) 600px, (min-width: 768px) 44vw, 82vw'
                    : '(min-width: 1024px) 896px, 88vw'
                }
              />
              <VStack gap={1}>
                <h3 className="text-title">{name}</h3>
                <p>{body}</p>
              </VStack>
            </VStack>
          ))}
        </Grid>
      </SketchCard>
    </ReadableContent>
  );
}
