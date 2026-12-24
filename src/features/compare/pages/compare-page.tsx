import Link from 'next/link';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SplitSection } from '@/components/layout/section';
import { UpdatedAt } from '@/components/layout/updated-at';
import { CatScene } from '@/components/marketing/cat-scene';
import { ComparisonTable } from '@/components/marketing/comparison-table';
import { FaqSection } from '@/components/marketing/faq-section';
import { ScreenPeek } from '@/components/media/screen-peek';
import { TextLink } from '@/components/navigation/text-link';
import { WebPageData } from '@/components/seo/web-page-data';
import { Doodle } from '@/components/sketch/doodle';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Grid, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import { GuideIcon } from '@/features/feature-guides/components/guide-icon';
import { GuideScreen } from '@/features/feature-guides/components/guide-screen';
import { getFeatureGuide } from '@/features/feature-guides/data/feature-guides';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';

import { COMPARE_CHECKED_AT, COMPARE_UPDATED_AT, compareApps } from '../data/compare';

const PHONE_SIZES = '236px';

export function ComparePage({ locale }: { locale: Locale }) {
  const { compare, nav, featureGuides, footer } = getMessages(locale);
  const { highlight } = compare;
  return (
    <MarketingLayout locale={locale} path="/compare">
      <WebPageData
        locale={locale}
        path="/compare"
        name={compare.title}
        description={compare.description}
        dateModified={COMPARE_UPDATED_AT}
      />
      <PageHero
        locale={locale}
        path="/compare"
        title={compare.title}
        currentLabel={nav.compare}
        description={compare.description}
        sceneTone="yellow"
        scene={
          <CatScene pose="hi">
            <Doodle name="cloud" className="absolute top-10 left-[6%] w-40 lg:w-45" />
            <Doodle name="cloud-small" className="absolute top-24 right-[7%] w-31" />
            <Doodle name="yarn" fill="purple" className="absolute right-[8%] bottom-9 w-29" />
          </CatScene>
        }
      >
        <UpdatedAt locale={locale} label={compare.checkedLabel} date={COMPARE_CHECKED_AT} />
      </PageHero>

      <Section title={compare.tableTitle}>
        <Grid columns={2} className="gap-x-12 gap-y-4 text-muted-foreground">
          {compare.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Grid>
        <ComparisonTable
          locale={locale}
          caption={compare.tableCaption}
          labelHeader={compare.featureLabel}
          columns={compareApps.map((app) => compare.apps[app])}
          highlightedColumn={0}
          groups={compare.rowGroups.map((rows) =>
            rows.map((row) => ({
              label: row.feature,
              values: compareApps.map((app) => row[app]),
            })),
          )}
        />
        <p className="text-caption text-muted-foreground">{compare.tableNote}</p>
      </Section>

      <VStack render={<section aria-labelledby="why-title" />} className="gap-7">
        <ReadableContent>
          <h2 id="why-title" className="text-display-md">
            {compare.whyTitle}
          </h2>
        </ReadableContent>
        <ReadableContent gutter="card">
          <SketchCard
            tone="pink"
            className="grid items-center gap-x-14 px-inset pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] md:pt-0"
          >
            <VStack align="start" gap={4} className="md:py-14">
              <h3 className="font-display text-display-md">{highlight.title}</h3>
              <p>{highlight.body}</p>
              <HStack wrap="wrap" className="gap-x-6 gap-y-1.5">
                {highlight.links.map((link) => (
                  <TextLink key={link.slug} locale={locale} path={getFeatureGuide(link.slug).path}>
                    {link.label}
                  </TextLink>
                ))}
              </HStack>
            </VStack>
            <ScreenPeek className="h-80 md:h-110">
              <GuideScreen
                locale={locale}
                screen="nudge-banner"
                alt={featureGuides.guides.nudge.screens[0].alt}
                sizes={PHONE_SIZES}
                className="mt-8 w-59 min-w-0"
              />
              <GuideScreen
                locale={locale}
                screen="comments-thread"
                alt={featureGuides.guides.comments.screens[0].alt}
                sizes={PHONE_SIZES}
                className="w-59 min-w-0"
              />
            </ScreenPeek>
          </SketchCard>
        </ReadableContent>
        <ReadableContent>
          <Grid render={<ul />} columns={2} className="gap-x-12 gap-y-8 pt-4">
            {compare.points.map((point) => (
              <HStack key={point.slug} render={<li />} gap={4}>
                <GuideIcon slug={point.slug} className="mt-1 size-6.5 shrink-0" />
                <VStack gap={1}>
                  <h3 className="text-title">
                    <Link
                      href={localizedPath(locale, getFeatureGuide(point.slug).path)}
                      className="underline-offset-4 hover:underline"
                    >
                      {point.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground">{point.body}</p>
                </VStack>
              </HStack>
            ))}
          </Grid>
        </ReadableContent>
      </VStack>

      <FaqSection locale={locale} title={featureGuides.faqTitle} items={compare.faq} />

      <SplitSection title={compare.sourcesTitle}>
        <VStack gap={4}>
          <Grid render={<ul />} columns={2} className="gap-x-6">
            {compare.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-brand-deep"
                >
                  {source.label}
                  <span className="sr-only">({footer.externalLinkLabel})</span>
                </a>
              </li>
            ))}
          </Grid>
          <p className="text-caption text-muted-foreground">
            {compare.disclaimer}{' '}
            <a href={`mailto:${footer.inquiryValue}`} className="underline underline-offset-4">
              {footer.inquiryValue}
            </a>
          </p>
        </VStack>
      </SplitSection>
    </MarketingLayout>
  );
}
