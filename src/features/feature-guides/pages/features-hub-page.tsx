import { Bell, type LucideIcon, Mic, Users } from 'lucide-react';
import Link from 'next/link';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { UpdatedAt } from '@/components/layout/updated-at';
import { CatScene } from '@/components/marketing/cat-scene';
import { FaqSection } from '@/components/marketing/faq-section';
import { ScreenPeek } from '@/components/media/screen-peek';
import { StructuredData } from '@/components/seo/structured-data';
import { WebPageData } from '@/components/seo/web-page-data';
import { Doodle } from '@/components/sketch/doodle';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button-variants';
import { Grid, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import { SITE_URL } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { groupTones } from '../components/group-tones';
import { GuideIcon } from '../components/guide-icon';
import { GuideLink } from '../components/guide-link';
import { GuideScreen } from '../components/guide-screen';
import { ServiceTabs } from '../components/service-tabs';
import {
  type FeatureGroupId,
  featureGuides,
  featuresHubUpdatedAt,
  getFeatureGroups,
  getFeatureGuide,
  premiumOnlyGuides,
} from '../data/feature-guides';

/** 묶음을 대표하는 가이드. 그 가이드의 첫 화면을 카드에 보여 준다. */
const groupLeads = {
  plan: 'todo-calendar',
  memo: 'memo',
  friends: 'nudge',
  daily: 'reminders',
  me: 'customize',
} as const satisfies Record<FeatureGroupId, string>;

/** 요약 문구(featureHub.summary)와 같은 순서 */
const summaryIcons: LucideIcon[] = [Mic, Users, Bell];

export function FeaturesHubPage({ locale }: { locale: Locale }) {
  const { featureHub: hub, featureGuides: labels, services } = getMessages(locale);
  return (
    <MarketingLayout locale={locale} path="/features">
      <WebPageData
        locale={locale}
        path="/features"
        type="CollectionPage"
        name={hub.title}
        description={hub.description}
        dateModified={featuresHubUpdatedAt}
      />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: hub.title,
          itemListElement: featureGuides.map((guide, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: labels.guides[guide.slug].title,
            url: `${SITE_URL}${localizedPath(locale, guide.path)}`,
          })),
        }}
      />
      <PageHero
        locale={locale}
        path="/features"
        title={hub.title}
        currentLabel={labels.breadcrumbLabel}
        description={hub.description}
        sceneTone="blue"
        scene={
          <CatScene pose="note">
            <Doodle name="sun" fill="yellow" className="absolute top-7 right-[7%] w-24 lg:w-29" />
            <Doodle name="cloud" className="absolute top-12 left-[6%] w-40 lg:w-49" />
            <Doodle name="bird" className="absolute top-14 left-[47%] w-11" />
            <Doodle
              name="fish"
              fill="orange"
              className="absolute right-[6%] bottom-11 w-27 -rotate-6"
            />
          </CatScene>
        }
      >
        <UpdatedAt locale={locale} label={labels.updatedLabel} date={featuresHubUpdatedAt} />
      </PageHero>

      <Section title={hub.summaryTitle}>
        <Grid render={<ul />} columns={3} className="gap-x-10 gap-y-8">
          {hub.summary.map((item, index) => {
            const Icon = summaryIcons[index];
            return (
              <VStack key={item.title} render={<li />} gap={2}>
                {Icon && <Icon aria-hidden="true" className="mb-1 size-7" />}
                <h3 className="text-title">{item.title}</h3>
                <p className="text-muted-foreground">{item.body}</p>
              </VStack>
            );
          })}
        </Grid>
      </Section>

      <ReadableContent gutter="card" className="grid gap-8">
        {getFeatureGroups().map((group, index) => (
          <FeatureGroupCard
            key={group.id}
            locale={locale}
            group={group}
            screenFirst={index % 2 === 0}
          />
        ))}
      </ReadableContent>

      <Section title={hub.screensTitle} description={hub.screensDescription}>
        <ServiceTabs locale={locale} />
        <p className="text-caption text-muted-foreground">{services.screenshotNote}</p>
      </Section>

      <ReadableContent gutter="card">
        <SketchCard
          tone="night"
          render={<section aria-labelledby="compare-title" />}
          className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 px-inset py-[clamp(2rem,4vw,3.125rem)]"
        >
          <VStack gap={2} className="max-w-2xl">
            <h2 id="compare-title" className="text-display-md">
              {hub.compareTitle}
            </h2>
            <p className="opacity-85">{hub.compareBody}</p>
          </VStack>
          <Link
            href={localizedPath(locale, '/compare')}
            className={buttonVariants({ variant: 'accent' })}
          >
            {hub.compareLink}
          </Link>
        </SketchCard>
      </ReadableContent>

      <FaqSection locale={locale} title={labels.faqTitle} items={hub.faq} />
    </MarketingLayout>
  );
}

interface FeatureGroupCardProps {
  locale: Locale;
  group: ReturnType<typeof getFeatureGroups>[number];
  /** 넓은 화면에서 앱 화면을 왼쪽에 둔다. */
  screenFirst: boolean;
}

function FeatureGroupCard({ locale, group, screenFirst }: FeatureGroupCardProps) {
  const { featureHub: hub, featureGuides: labels } = getMessages(locale);
  const text = hub.groups[group.id];
  const lead = getFeatureGuide(groupLeads[group.id]);
  const titleId = `group-${group.id}-title`;
  return (
    <SketchCard
      id={`group-${group.id}`}
      tone={groupTones[group.id]}
      render={<section aria-labelledby={titleId} />}
      className={cn(
        'grid gap-x-10 px-inset',
        screenFirst ? 'md:grid-cols-[18rem_minmax(0,1fr)]' : 'md:grid-cols-[minmax(0,1fr)_18rem]',
      )}
    >
      <VStack className="py-[clamp(1.75rem,3.2vw,2.75rem)]">
        <p className="font-display text-display-sm font-bold">{text.hand}</p>
        <h2 id={titleId} className="mt-1 text-display-md">
          {text.title}
        </h2>
        <p className="mt-2 max-w-2xl">{text.body}</p>
        <Grid render={<ul />} className="mt-5 gap-x-7 gap-y-1.5 lg:grid-cols-2">
          {group.guides.map((guide) => (
            <li key={guide.slug}>
              <GuideLink
                locale={locale}
                guide={guide}
                placement="features_hub"
                className="group flex min-h-19 items-start gap-3.5 py-2.5"
              >
                <GuideIcon slug={guide.slug} className="mt-0.5 size-5.5 shrink-0" />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2 text-body-lg leading-snug font-bold underline-offset-4 group-hover:underline">
                    {labels.guides[guide.slug].label}
                    {premiumOnlyGuides.has(guide.slug) && (
                      <Badge className="bg-foreground text-background">{hub.premiumBadge}</Badge>
                    )}
                  </span>
                  <span className="mt-0.5 block text-caption">
                    {labels.guides[guide.slug].cardDescription}
                  </span>
                </span>
              </GuideLink>
            </li>
          ))}
        </Grid>
      </VStack>
      <ScreenPeek className={cn('h-80 self-end md:h-105', screenFirst && 'md:order-first')}>
        <GuideScreen
          locale={locale}
          screen={lead.screens[0]}
          alt={labels.guides[lead.slug].screens[0].alt}
          sizes="262px"
          className={cn('w-64', screenFirst ? '-rotate-2' : 'rotate-2')}
        />
      </ScreenPeek>
    </SketchCard>
  );
}
