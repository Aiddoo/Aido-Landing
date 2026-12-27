import { zip } from 'es-toolkit';

import { Section } from '@/components/layout/section';
import { AutoplayVideo } from '@/components/media/autoplay-video';
import { appVideos } from '@/components/media/data/app-videos';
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

import { weatherSceneVideos } from '../data/guide-videos';
import { GuideScreen } from './guide-screen';

interface WeatherSectionProps {
  locale: Locale;
}

/** 날씨 가이드에만 있는 화면 구성·장면·브리핑 설명 */
export function WeatherSections({ locale }: WeatherSectionProps) {
  return (
    <>
      <LayoutSection locale={locale} />
      <ScenesSection locale={locale} />
      <BriefingSection locale={locale} />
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
            <GuideScreen
              locale={locale}
              screen="weather-rain-android"
              alt={scenePhone.alt}
              sizes="176px"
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
