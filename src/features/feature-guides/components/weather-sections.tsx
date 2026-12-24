import { zip } from 'es-toolkit';

import { Section, SectionHeading } from '@/components/layout/section';
import { AutoplayVideo } from '@/components/media/autoplay-video';
import { appVideos } from '@/components/media/data/app-videos';
import { DeviceVideo } from '@/components/media/device-video';
import { SketchCard } from '@/components/sketch/sketch-card';
import { StepNumber } from '@/components/sketch/step-number';
import { Box, Grid, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { weatherCaseScreens, weatherDeviceScreens } from '../data/guide-screens';
import { weatherSceneVideos } from '../data/guide-videos';
import { GuideScreen } from './guide-screen';

interface WeatherSectionProps {
  locale: Locale;
}

/** 날씨 가이드에만 있는 화면 구성·장면·상황·브리핑·기기 설명 */
export function WeatherSections({ locale }: WeatherSectionProps) {
  return (
    <>
      <LayoutSection locale={locale} />
      <ScenesSection locale={locale} />
      <CasesSection locale={locale} />
      <BriefingSection locale={locale} />
      <DevicesSection locale={locale} />
    </>
  );
}

function LayoutSection({ locale }: WeatherSectionProps) {
  const labels = getMessages(locale).featureGuides;
  return (
    <Section title={labels.layoutTitle}>
      <Grid render={<ol />} columns={3} className="gap-x-9 gap-y-7">
        {labels.guides.weather.layout.map((item, index) => (
          <HStack key={item.title} render={<li />} gap={4}>
            <StepNumber className="size-11 text-title">{index + 1}</StepNumber>
            <VStack gap={1} className="pt-2">
              <h3 className="text-title">{item.title}</h3>
              <p className="text-label text-muted-foreground">{item.body}</p>
            </VStack>
          </HStack>
        ))}
      </Grid>
    </Section>
  );
}

function ScenesSection({ locale }: WeatherSectionProps) {
  const { featureGuides: labels, media } = getMessages(locale);
  const { scenes, scenePhone } = labels.guides.weather;
  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="night"
        render={<section aria-labelledby="scenes-title" />}
        className="px-inset py-[clamp(2rem,4vw,3.375rem)]"
      >
        <Grid align="center" className="gap-8 md:grid-cols-[minmax(0,1fr)_11rem]">
          <VStack gap={3}>
            <h2 id="scenes-title" className="text-display-md">
              {labels.scenesTitle}
            </h2>
            <p className="max-w-3xl opacity-85">{labels.scenesDescription}</p>
          </VStack>
          <VStack render={<figure />} gap={3} className="mx-auto w-44">
            <DeviceVideo
              locale={locale}
              video="weather-phone-thunderstorms"
              device="android"
              label={scenePhone.alt}
            />
            <figcaption className="text-center text-caption">{scenePhone.caption}</figcaption>
          </VStack>
        </Grid>
        <Grid render={<ul />} className="mt-9 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {zip(weatherSceneVideos, scenes).map(([scene, text]) => {
            const { webm, mp4, poster, width, height } = appVideos[scene.video];
            return (
              <VStack key={scene.video} render={<li />} gap={2}>
                <Box
                  className="relative overflow-hidden rounded-xl"
                  style={{ aspectRatio: `${width} / ${height}` }}
                >
                  <AutoplayVideo
                    webm={webm}
                    mp4={mp4}
                    poster={poster}
                    aria-label={text.alt}
                    labels={media}
                  />
                </Box>
                <p className="px-1 text-label font-semibold">
                  {text.name}{' '}
                  <span className="text-caption font-normal opacity-75">
                    {scene.time === 'night' ? labels.nightLabel : labels.dayLabel}
                  </span>
                </p>
              </VStack>
            );
          })}
        </Grid>
      </SketchCard>
    </ReadableContent>
  );
}

function CasesSection({ locale }: WeatherSectionProps) {
  const labels = getMessages(locale).featureGuides;
  return (
    <Section title={labels.casesTitle} description={labels.casesDescription}>
      <Grid render={<ol />} className="gap-x-10 gap-y-9 md:grid-cols-2">
        {zip(weatherCaseScreens, labels.guides.weather.cases).map(([screen, item], index) => (
          <HStack key={screen} render={<li />} gap={5}>
            <GuideScreen
              locale={locale}
              screen={screen}
              alt={item.alt}
              sizes="(min-width: 640px) 152px, 116px"
              className={`w-29 shrink-0 sm:w-38 ${index % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
            />
            <VStack gap={2} className="min-w-0 text-label">
              <h3 className="text-title">{item.title}</h3>
              <p className="text-muted-foreground">{item.body}</p>
              <ul className="list-disc space-y-1 pl-4.5 text-caption text-muted-foreground">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </VStack>
          </HStack>
        ))}
      </Grid>
    </Section>
  );
}

function BriefingSection({ locale }: WeatherSectionProps) {
  const labels = getMessages(locale).featureGuides;
  const { briefing } = labels.guides.weather;
  return (
    <Section title={labels.briefingTitle} description={briefing.introduction}>
      <VStack gap={4}>
        <Table aria-label={labels.briefingTitle}>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="w-2/5 border-b-2 border-rule text-muted-foreground">
                {labels.briefingWhenLabel}
              </TableHead>
              <TableHead scope="col" className="border-b-2 border-rule text-muted-foreground">
                {labels.briefingShowsLabel}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {briefing.rows.map((row) => (
              <TableRow key={row.when}>
                <TableHead scope="row" className="border-b group-last/row:border-b-0">
                  {row.when}
                </TableHead>
                <TableCell className="border-b group-last/row:border-b-0">{row.shows}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-caption text-muted-foreground">{briefing.note}</p>
      </VStack>
    </Section>
  );
}

/** 좁은 iPhone Duo와 넓은 iPad를 한 줄에 나란히 둔다. */
function DevicesSection({ locale }: WeatherSectionProps) {
  const labels = getMessages(locale).featureGuides;
  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="yellow"
        render={<section aria-labelledby="weather-devices-title" />}
        className="flex flex-col gap-8 px-inset py-[clamp(2rem,4vw,3.375rem)]"
      >
        <SectionHeading
          id="weather-devices-title"
          title={labels.devicesTitle}
          description={labels.devicesDescription}
        />
        <Grid
          render={<ul />}
          align="end"
          className="gap-x-14 gap-y-9 md:grid-cols-[16rem_minmax(0,1fr)]"
        >
          {zip(weatherDeviceScreens, labels.guides.weather.devices).map(([screen, item]) => (
            <VStack key={screen} render={<li />} gap={4}>
              <GuideScreen
                locale={locale}
                screen={screen}
                alt={item.alt}
                sizes="(min-width: 768px) 60vw, 88vw"
                className={screen === 'weather-duo' ? 'max-w-64' : undefined}
              />
              <VStack gap={1}>
                <h3 className="text-title">{item.name}</h3>
                <p className="text-label">{item.body}</p>
              </VStack>
            </VStack>
          ))}
        </Grid>
      </SketchCard>
    </ReadableContent>
  );
}
