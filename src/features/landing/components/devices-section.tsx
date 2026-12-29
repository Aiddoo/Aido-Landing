import { HomeScreen } from '@/components/media/device-screen';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Box, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export function DevicesSection({ locale }: { locale: Locale }) {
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
