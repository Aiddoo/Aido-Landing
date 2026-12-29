'use client';

import { type ReactNode, useState } from 'react';

import { getArtSource } from '@/components/media/image-source';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { Doodle } from '@/components/sketch/doodle';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Tape } from '@/components/sketch/tape';
import { Grid, HStack, VStack } from '@/components/ui/layout';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { CatPickerContent } from '@/i18n/messages/home';
import { type ProfileCatKey, profileCatKeys, profileCats } from '@/lib/profile-cats';

export interface CatPickerProps {
  content: CatPickerContent;
  heading: ReactNode;
  footnote: ReactNode;
}

/** 앱의 프로필 고르기처럼 고양이 9마리 중 하나를 고르면 내 프로필에 바로 보인다. */
export function CatPicker({ content, heading, footnote }: CatPickerProps) {
  const [cat, setCat] = useState<ProfileCatKey>('default');
  return (
    <Grid
      align="center"
      className="gap-x-[clamp(2.25rem,5vw,4.5rem)] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
    >
      <VStack align="start" gap={6}>
        {heading}
        <SketchCard className="flex w-full max-w-md items-center gap-5 px-6 py-6">
          <Tape />
          <ResponsiveImage
            key={cat}
            source={getArtSource(profileCats[cat])}
            alt=""
            width={124}
            height={124}
            sizes="124px"
            className="size-24 -rotate-3 animate-pop rounded-xl sm:size-31"
          />
          <VStack aria-live="polite">
            <span className="text-caption text-muted-foreground">{content.profileLabel}</span>
            <span className="font-display text-display-sm font-bold">{content.names[cat]}</span>
          </VStack>
        </SketchCard>
        {footnote}
        <HStack
          align="end"
          gap={2}
          aria-hidden="true"
          className="hidden -rotate-3 self-end font-display text-[1.6875rem] font-bold lg:flex"
        >
          {content.hint}
          <Doodle name="arrow" className="w-14 -scale-x-100 rotate-24" />
        </HStack>
      </VStack>
      <SketchCard className="p-4 sm:p-7">
        <RadioGroup
          aria-label={content.groupLabel}
          value={cat}
          onValueChange={setCat}
          className="grid grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-5"
        >
          {profileCatKeys.map((key) => (
            <RadioGroupItem
              key={key}
              value={key}
              className="group/cat flex flex-col items-center gap-2 text-center text-micro font-semibold sm:text-caption"
            >
              <span className="sketch-frame block w-full transition-[rotate,translate] duration-150 sketch-frame-sm group-hover/cat:-translate-y-0.5 group-hover/cat:-rotate-2 group-data-checked/cat:bg-brand">
                <ResponsiveImage
                  source={getArtSource(profileCats[key])}
                  alt=""
                  width={180}
                  height={145}
                  sizes="(min-width: 1024px) 180px, 30vw"
                  className="aspect-5/4 w-full rounded-[1.05rem] object-cover p-1.5 group-data-checked/cat:p-2 [&]:rounded-[1.05rem]"
                />
              </span>
              <span className="rounded-sm px-2.5 py-0.5 leading-snug text-balance group-data-checked/cat:bg-brand group-data-checked/cat:text-primary-foreground">
                {content.names[key]}
              </span>
            </RadioGroupItem>
          ))}
        </RadioGroup>
      </SketchCard>
    </Grid>
  );
}
