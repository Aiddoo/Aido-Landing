import { zip } from 'es-toolkit';

import { SectionHeading } from '@/components/layout/section';
import { DeviceVideo } from '@/components/media/device-video';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Grid, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { commentStoryVideos } from '../data/guide-videos';

/** 댓글·답글·하트·알림이 이어지는 모습을 실제 녹화로 보여 준다. */
export function CommentStorySection({ locale }: { locale: Locale }) {
  const labels = getMessages(locale).featureGuides;
  const { story } = labels.guides.comments;
  return (
    <ReadableContent gutter="card">
      <SketchCard
        tone="blue"
        render={<section aria-labelledby="story-title" />}
        className="flex flex-col gap-9 px-inset py-[clamp(2rem,4vw,3.375rem)]"
      >
        <SectionHeading
          id="story-title"
          title={labels.storyTitle}
          description={labels.storyDescription}
        />
        <Grid render={<ol />} columns={4} className="gap-x-6 gap-y-9 sm:gap-x-8">
          {zip(commentStoryVideos, story).map(([video, item], index) => (
            <VStack key={video} render={<li />} gap={2}>
              <DeviceVideo
                locale={locale}
                video={video}
                device="iphone"
                label={item.alt}
                className="mx-auto mb-3 max-w-53"
              />
              <h3 className="text-title">
                {index + 1}. {item.title}
              </h3>
              <p className="text-label">{item.body}</p>
            </VStack>
          ))}
        </Grid>
        <p className="text-caption">{labels.videoNote}</p>
      </SketchCard>
    </ReadableContent>
  );
}
