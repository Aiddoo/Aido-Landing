import { groupBy } from 'es-toolkit';
import { ChevronDown } from 'lucide-react';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { SplitLayout, SplitSection } from '@/components/layout/section';
import { UpdatedAt } from '@/components/layout/updated-at';
import { CatScene } from '@/components/marketing/cat-scene';
import { ScreenPeek } from '@/components/media/screen-peek';
import { TextLink } from '@/components/navigation/text-link';
import { WebPageData } from '@/components/seo/web-page-data';
import { Doodle } from '@/components/sketch/doodle';
import { PawStamp } from '@/components/sketch/paw-stamp';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Badge } from '@/components/ui/badge';
import { HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { formatContentDate } from '@/lib/format-content-date';
import { keepPhrasesTogether } from '@/lib/keep-phrases-together';

import { CopyUpdateSummary } from '../components/copy-update-summary';
import { ReleaseScreen } from '../components/release-screen';
import { UpdateChanges } from '../components/update-changes';
import { FilterableUpdates, UpdateFilter } from '../components/update-filter';
import {
  patchNotesUpdatedAt,
  releaseNotes,
  reviewSubmissions,
  updateNotes,
} from '../data/patch-notes';
import { getReleaseHighlightByVersion, releaseHighlights } from '../data/release-highlights';
import { ReleaseHighlightPolicy } from '../domains/release-highlight.model';
import { type ReviewSubmission, type UpdateNote, UpdatePolicy } from '../domains/update.model';

/** 접지 않고 본문에 펼쳐 두는 최근 업데이트 수 */
const RECENT_COUNT = 4;

/** 검색 결과 설명. 최신 앱 출시를 넣어 배포마다 새 소식이 보이게 한다. */
export function getPatchNotesMetaDescription(locale: Locale) {
  const [release] = releaseNotes;
  return getMessages(locale)
    .patchNotes.metaDescription.replace('{version}', release.version)
    .replace('{summary}', release.summary[locale]);
}

export function PatchNotesPage({ locale }: { locale: Locale }) {
  const { patchNotes: labels, home } = getMessages(locale);
  const firstReleaseDate = updateNotes.at(-1)?.date ?? patchNotesUpdatedAt;
  return (
    <MarketingLayout locale={locale} path="/patch-notes">
      <WebPageData
        locale={locale}
        path="/patch-notes"
        type="CollectionPage"
        name={labels.metaTitle}
        description={getPatchNotesMetaDescription(locale)}
        datePublished={firstReleaseDate}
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
        {updateNotes.slice(0, RECENT_COUNT).map((update) => (
          <RecentUpdate key={update.id} locale={locale} update={update} />
        ))}
        <UpdateArchive locale={locale} updates={updateNotes.slice(RECENT_COUNT)} />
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

interface UpdateEntryProps {
  locale: Locale;
  update: UpdateNote;
}

function SubmissionEntry({ locale, submission }: { locale: Locale; submission: ReviewSubmission }) {
  const labels = getMessages(locale).patchNotes;
  return (
    <SplitLayout
      render={<article />}
      id={UpdatePolicy.anchorId(submission)}
      start={
        <VStack gap={1}>
          <HStack align="center" gap={3}>
            <h2 className="text-display-sm">{submission.version}</h2>
            <Badge>{labels.submitted}</Badge>
          </HStack>
          <UpdateDate locale={locale} date={submission.submittedOn} />
        </VStack>
      }
    >
      <p className="text-body-lg">{keepPhrasesTogether(submission.summary[locale])}</p>
    </SplitLayout>
  );
}

function RecentUpdate({ locale, update }: UpdateEntryProps) {
  const labels = getMessages(locale).patchNotes;
  const { title, description } = UpdatePolicy.headline(update, locale);
  const isApp = update.kind === 'app';
  const isLatestRelease = isApp && update.version === releaseNotes[0].version;
  const highlight = isApp && getReleaseHighlightByVersion(update.version);
  return (
    <SplitLayout
      render={<article aria-labelledby={`${update.id}-title`} />}
      id={update.id}
      data-filterable
      data-update-id={update.id}
      data-release-version={isApp ? update.version : undefined}
      start={
        <HStack
          align="baseline"
          wrap="wrap"
          className="gap-x-4 gap-y-1 lg:sticky lg:top-26 lg:flex-col"
        >
          <HStack align="center" gap={3}>
            <p className="font-display text-[2.125rem] leading-tight font-bold">
              {isApp ? update.version : labels.serviceUpdate}
            </p>
            {isLatestRelease && <Badge>{labels.latest}</Badge>}
          </HStack>
          <UpdateDate locale={locale} date={update.date} />
        </HStack>
      }
    >
      <h2 id={`${update.id}-title`} className={highlight ? 'text-display-md' : 'text-display-sm'}>
        {keepPhrasesTogether(title)}
      </h2>
      {description && (
        <p className="mt-3 text-muted-foreground">{keepPhrasesTogether(description)}</p>
      )}
      {update.kind === 'service' && (
        <p className="mt-3 text-muted-foreground">{labels.noAppUpdateNeeded}</p>
      )}
      {highlight && (
        <SketchCard tone={isLatestRelease ? 'yellow' : 'blue'} className="mt-7 before:hidden">
          <ScreenPeek className="h-80 sm:h-108">
            {ReleaseHighlightPolicy.previewScreens(highlight.sections).map((screen, index) => (
              <ReleaseScreen
                key={screen.key}
                locale={locale}
                screen={screen.key}
                alt={screen.alt[locale]}
                sizes="(min-width: 640px) 220px, 36vw"
                className={index === 0 ? 'mt-8 w-59 min-w-0' : 'w-59 min-w-0'}
              />
            ))}
          </ScreenPeek>
        </SketchCard>
      )}
      <UpdateChanges locale={locale} update={update} headingLevel="h3" className="mt-7" />
      {(highlight || isLatestRelease) && (
        <HStack wrap="wrap" align="center" className="mt-6 gap-x-6 gap-y-1">
          {highlight && (
            <TextLink locale={locale} path={highlight.path} data-slot="release-highlights-link">
              {labels.highlightsLink.replace('{version}', highlight.version)}
            </TextLink>
          )}
          {isLatestRelease && (
            <CopyUpdateSummary
              text={UpdatePolicy.formatStoreNotes(update, locale)}
              labels={{
                copySummary: labels.copySummary,
                summaryCopied: labels.summaryCopied,
                copySummaryFallback: labels.copySummaryFallback,
                updateSummary: labels.updateSummary,
              }}
            />
          )}
        </HStack>
      )}
    </SplitLayout>
  );
}

function UpdateArchive({ locale, updates }: { locale: Locale; updates: UpdateNote[] }) {
  const labels = getMessages(locale).patchNotes;
  const months = Object.entries(groupBy(updates, (update) => update.date.slice(0, 7)));
  return (
    <SplitSection
      data-filterable
      title={labels.archiveTitle}
      description={labels.archiveDescription}
      aside={<Doodle name="cat" className="hidden w-32 -rotate-6 lg:block" />}
    >
      {months.map(([month, monthUpdates], index) => (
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

function ArchivedUpdate({ locale, update }: UpdateEntryProps) {
  const labels = getMessages(locale).patchNotes;
  const { title, description } = UpdatePolicy.headline(update, locale);
  const highlight = update.kind === 'app' && getReleaseHighlightByVersion(update.version);
  return (
    <details
      id={update.id}
      data-filterable
      data-update-id={update.id}
      data-release-version={update.kind === 'app' ? update.version : undefined}
      className="group/update border-b last:border-b-0"
    >
      <summary className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 py-3.5 text-label sm:grid-cols-[6.5rem_minmax(0,1fr)_auto]">
        <h4>{update.kind === 'app' ? update.version : labels.serviceUpdate}</h4>
        <span className="col-span-2 row-start-2 decoration-rule underline-offset-4 group-hover/update:underline sm:col-span-1 sm:row-start-auto">
          {keepPhrasesTogether(title)}
        </span>
        <UpdateDate locale={locale} date={update.date} />
      </summary>
      <VStack gap={4} className="pt-1 pb-7 text-label">
        {description && <p>{keepPhrasesTogether(description)}</p>}
        {update.kind === 'service' && (
          <p className="text-muted-foreground">{labels.noAppUpdateNeeded}</p>
        )}
        <UpdateChanges locale={locale} update={update} headingLevel="h5" />
        {highlight && (
          <TextLink
            locale={locale}
            path={highlight.path}
            data-slot="release-highlights-link"
            className="self-start"
          >
            {labels.highlightsLink.replace('{version}', highlight.version)}
          </TextLink>
        )}
      </VStack>
    </details>
  );
}

function UpdateDate({ locale, date }: { locale: Locale; date: string }) {
  return (
    <time dateTime={date} className="text-caption whitespace-nowrap text-muted-foreground">
      {formatContentDate(date, locale)}
    </time>
  );
}
