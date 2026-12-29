import type { ReactNode } from 'react';

import { Doodle } from '@/components/sketch/doodle';
import { StickyNote } from '@/components/sketch/sticky-note';
import { Box } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import type { FeatureGuideSlug } from '../data/feature-guide-routes';
import type { FeatureGroupId, FeatureGuide, GuideScreens } from '../domains/feature-guide.model';
import { GuideScreen } from './guide-screen';

const cloud = <Doodle name="cloud" className="absolute top-9 left-[5%] w-36 lg:w-43" />;

const groupDoodles: Record<FeatureGroupId, ReactNode> = {
  plan: (
    <>
      {cloud}
      <Doodle name="sun" fill="orange" className="absolute top-6 right-[5%] w-20 lg:w-26" />
    </>
  ),
  voice: (
    <>
      {cloud}
      <Doodle name="pencil" fill="yellow" className="absolute bottom-11 left-[8%] w-24" />
    </>
  ),
  friends: (
    <>
      {cloud}
      <Doodle name="heart" fill="orange" className="absolute top-10 right-[6%] w-18 rotate-9" />
    </>
  ),
  daily: (
    <>
      {cloud}
      <Doodle name="bell" fill="yellow" className="absolute bottom-12 left-[8%] w-22 -rotate-8" />
    </>
  ),
  me: (
    <>
      {cloud}
      <Doodle name="yarn" fill="purple" className="absolute bottom-11 left-[6%] w-29" />
    </>
  ),
};

/** 묶음 그림 대신 자기 그림을 쓰는 가이드 */
const guideDoodles: Partial<Record<FeatureGuideSlug, ReactNode>> = {
  nudge: (
    <>
      {cloud}
      <Doodle name="plane" className="absolute bottom-17 left-[5%] w-35" />
    </>
  ),
  'friend-invite': (
    <>
      {cloud}
      <Doodle name="gift" fill="yellow" className="absolute bottom-12 left-[7%] w-26 -rotate-5" />
    </>
  ),
  weather: (
    <>
      <Doodle name="sun" fill="yellow" className="absolute top-7 left-[6%] w-28" />
      <Doodle name="cloud" className="absolute top-23 left-[9%] w-37" />
      <Doodle name="rain" className="absolute top-44 left-[15%] w-21" />
    </>
  ),
  premium: (
    <>
      <Doodle name="star" fill="yellow" className="absolute top-13 left-[12%] w-11" />
      <Doodle name="star" fill="yellow" className="absolute top-24 left-[26%] w-7" />
      <Doodle name="star" fill="yellow" className="absolute top-15 right-[5%] w-9" />
      <Doodle name="fish" fill="orange" className="absolute bottom-15 left-[5%] w-31 -rotate-7" />
    </>
  ),
};

export interface GuideSceneProps {
  locale: Locale;
  guide: FeatureGuide;
  hero: GuideScreens['hero'];
}

/** 가이드 머리의 오른쪽 그림. 첫 화면과 묶음을 소개하는 쪽지를 보여 준다. */
export function GuideScene({ locale, guide, hero }: GuideSceneProps) {
  const { featureHub } = getMessages(locale);
  return (
    <Box className="relative h-105 lg:h-full lg:min-h-130">
      {guideDoodles[guide.slug] ?? groupDoodles[guide.group]}
      <GuideScreen
        locale={locale}
        screen={hero.screen}
        alt={hero.alt}
        sizes="(min-width: 1024px) 290px, 240px"
        preload
        fetchPriority="high"
        className="absolute top-10 left-[42%] w-60 rotate-3 lg:w-[clamp(15rem,20vw,18.25rem)]"
      />
      <StickyNote className="absolute top-[46%] left-[4%] z-3 max-w-44 -rotate-4 sm:max-w-50">
        {featureHub.groups[guide.group].hand}
      </StickyNote>
    </Box>
  );
}
