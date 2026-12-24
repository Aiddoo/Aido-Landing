import { zip } from 'es-toolkit';

import { PawCheckList } from '@/components/marketing/paw-check-list';
import { getAppScreenshot } from '@/components/media/data/app-screenshots';
import { DeviceScreen } from '@/components/media/device-screen';
import { ScreenFigure } from '@/components/media/screen-figure';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Tape } from '@/components/sketch/tape';
import { Badge } from '@/components/ui/badge';
import { HStack, VStack } from '@/components/ui/layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { serviceFeatures } from '../data/service-features';

const SCREEN_TILTS = ['-rotate-1', 'rotate-1', '-rotate-1'];

/** 기능을 고르면 실제 iPhone·Android 화면과 설명을 보여 준다. */
export function ServiceTabs({ locale }: { locale: Locale }) {
  const { services } = getMessages(locale);
  return (
    <Tabs defaultValue={serviceFeatures[0].id} className="flex flex-col gap-9">
      <TabsList aria-label={services.jumpLabel}>
        {serviceFeatures.map(({ id }) => (
          <TabsTrigger key={id} value={id}>
            {services.features[id].navigationLabel}
          </TabsTrigger>
        ))}
      </TabsList>
      {serviceFeatures.map((feature) => {
        const text = services.features[feature.id];
        return (
          <TabsContent key={feature.id} value={feature.id}>
            <SketchCard
              tone="lavender"
              className="flex flex-wrap items-center gap-x-12 gap-y-9 px-6 py-10 sm:px-10"
            >
              <Tape />
              <VStack align="start" gap={4} className="flex-[1_1_21rem]">
                {'premium' in feature && (
                  <HStack gap={2}>
                    <Badge>{services.premiumLabel}</Badge>
                    <Badge>{services.sampleLabel}</Badge>
                  </HStack>
                )}
                <h3 className="font-display text-display-md">{text.title}</h3>
                <p>{text.description}</p>
                <PawCheckList items={text.details} />
              </VStack>
              <HStack justify="center" className="flex-[1.2_1_20rem] gap-3 sm:gap-7">
                {zip([...feature.screenshots], text.captions).map(
                  ([screenshot, caption], index) => {
                    const { platform, ...screen } = getAppScreenshot(locale, screenshot);
                    const platformLabel =
                      platform === 'ios' ? services.iosLabel : services.androidLabel;
                    return (
                      <ScreenFigure
                        key={screenshot}
                        caption={caption}
                        className="max-w-55 min-w-0 flex-1"
                      >
                        <DeviceScreen
                          {...screen}
                          alt={`${platformLabel} · ${caption}`}
                          sizes="(min-width: 640px) 220px, 45vw"
                          className={SCREEN_TILTS[index]}
                        />
                      </ScreenFigure>
                    );
                  },
                )}
              </HStack>
            </SketchCard>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
