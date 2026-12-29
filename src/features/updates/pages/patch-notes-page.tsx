import { ChevronDown } from 'lucide-react';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { SplitLayout, SplitSection } from '@/components/layout/section';
import { UpdatedAt } from '@/components/layout/updated-at';
import { CatScene } from '@/components/marketing/cat-scene';
import { TextLink } from '@/components/navigation/text-link';
import { WebPageData } from '@/components/seo/web-page-data';
import { Doodle } from '@/components/sketch/doodle';
import { PawStamp } from '@/components/sketch/paw-stamp';
import { HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { formatContentDate } from '@/lib/format-content-date';

import { SubmissionEntry, RecentUpdate, ArchivedUpdate } from '../components/update-entry';
import { FilterableUpdates, UpdateFilter } from '../components/update-filter';
import {
  patchNotesUpdatedAt,
  latestRelease,
  reviewSubmissions,
  updateNotes,
} from '../data/patch-notes';
import { releaseHighlights } from '../data/release-highlights';
import { type UpdateMonth, UpdatePolicy } from '../domains/update.model';

export function PatchNotesPage({ locale }: { locale: Locale }) {
  const { patchNotes: labels, home } = getMessages(locale);
  const { recent, months, publishedOn } = UpdatePolicy.archive(updateNotes);
  return (
    <MarketingLayout locale={locale} path="/patch-notes">
      <WebPageData
        locale={locale}
        path="/patch-notes"
        type="CollectionPage"
        name={labels.metaTitle}
        description={UpdatePolicy.metaDescription(latestRelease, locale, labels.metaDescription)}
        datePublished={publishedOn ?? patchNotesUpdatedAt}
        dateModified={patchNotesUpdatedAt}
      />
      <PageHero
        locale={locale}
        path="/patch-notes"
        title={labels.title}
        description={labels.description}
        sceneTone="pink"
        scene={
          <CatScene pose="note">
            <Doodle name="cloud" className="absolute top-9 left-[7%] w-36 lg:w-43" />
            <Doodle name="pencil" fill="yellow" className="absolute top-16 right-[9%] w-23" />
          </CatScene>
        }
      >
        <UpdatedAt locale={locale} label={labels.updatedLabel} date={patchNotesUpdatedAt} />
      </PageHero>
      <ReadableContent render={<nav aria-label={labels.highlightsTitle} />}>
        <h2 className="text-display-sm">{labels.highlightsTitle}</h2>
        <HStack render={<ul />} wrap="wrap" className="mt-3 gap-x-6 gap-y-1">
          {releaseHighlights.map(({ version, path }) => (
            <li key={path}>
              <TextLink locale={locale} path={path} prefetch={false}>
                {version}
              </TextLink>
            </li>
          ))}
        </HStack>
      </ReadableContent>
      <FilterableUpdates gap="section">
        <SplitLayout start={null}>
          <UpdateFilter labels={labels} />
        </SplitLayout>
        {reviewSubmissions.map((submission) => (
          <SubmissionEntry key={submission.version} locale={locale} submission={submission} />
        ))}
        {recent.map((update) => (
          <RecentUpdate key={update.id} locale={locale} update={update} />
        ))}
        {months.length > 0 && <UpdateArchive locale={locale} months={months} />}
      </FilterableUpdates>
      <ReadableContent className="flex items-center justify-center gap-5">
        <PawStamp
          aria-hidden="true"
          label={home.hero.stampLabel}
          className="-rotate-9 text-[0.85rem]"
        />
        <p className="font-semibold">{labels.closingNote}</p>
      </ReadableContent>
    </MarketingLayout>
  );
}

function UpdateArchive({ locale, months }: { locale: Locale; months: readonly UpdateMonth[] }) {
  const labels = getMessages(locale).patchNotes;
  return (
    <SplitSection
      data-filterable
      title={labels.archiveTitle}
      description={labels.archiveDescription}
      aside={<Doodle name="cat" className="hidden w-32 -rotate-6 lg:block" />}
    >
      {months.map(({ month, updates: monthUpdates }, index) => (
        <details
          key={month}
          open={index === 0}
          data-filterable
          data-slot="archive-month"
          data-release-month={month}
          className="group/month"
        >
          <summary className="sketch-rule flex min-h-16 items-baseline gap-3.5 pt-3 pb-3.5">
            <h3 className="font-display text-[1.6875rem] leading-snug">
              {formatContentDate(`${month}-01`, locale, true)}
            </h3>
            <span className="text-caption text-muted-foreground">
              {monthUpdates.length === 1
                ? labels.releaseCountOne
                : labels.releaseCount.replace('{count}', String(monthUpdates.length))}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="ml-auto size-5.5 shrink-0 self-center transition-[rotate] duration-150 group-open/month:rotate-180"
            />
          </summary>
          <VStack className="pb-6">
            {monthUpdates.map((update) => (
              <ArchivedUpdate key={update.id} locale={locale} update={update} />
            ))}
          </VStack>
        </details>
      ))}
    </SplitSection>
  );
}
