import { SplitLayout } from '@/components/layout/section';
import { ScreenPeek } from '@/components/media/screen-peek';
import { TextLink } from '@/components/navigation/text-link';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Badge } from '@/components/ui/badge';
import { HStack, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { formatContentDate } from '@/lib/format-content-date';
import { keepPhrasesTogether } from '@/lib/keep-phrases-together';

import { latestRelease } from '../data/patch-notes';
import { releaseHighlights } from '../data/release-highlights';
import { ReleaseHighlightPolicy } from '../domains/release-highlight.model';
import { type ReviewSubmission, type UpdateNote, UpdatePolicy } from '../domains/update.model';
import { CopyUpdateSummary } from './copy-update-summary';
import { ReleaseScreen } from './release-screen';
import { UpdateChanges } from './update-changes';

interface UpdateEntryProps {
  locale: Locale;
  update: UpdateNote;
}

export function SubmissionEntry({
  locale,
  submission,
}: {
  locale: Locale;
  submission: ReviewSubmission;
}) {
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

export function RecentUpdate({ locale, update }: UpdateEntryProps) {
  const labels = getMessages(locale).patchNotes;
  const { title, description } = UpdatePolicy.headline(update, locale);
  const isAppRelease = update.kind === 'app';
  const isLatestRelease = UpdatePolicy.isLatestRelease(update, latestRelease);
  const highlight = ReleaseHighlightPolicy.forUpdate(update, releaseHighlights);
  return (
    <SplitLayout
      render={<article aria-labelledby={`${update.id}-title`} />}
      id={update.id}
      data-filterable
      data-update-id={update.id}
      data-release-version={isAppRelease ? update.version : undefined}
      start={
        <HStack
          align="baseline"
          wrap="wrap"
          className="gap-x-4 gap-y-1 lg:sticky lg:top-26 lg:flex-col"
        >
          <HStack align="center" gap={3}>
            <p className="font-display text-[2.125rem] leading-tight font-bold">
              {isAppRelease ? update.version : labels.serviceUpdate}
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
            {ReleaseHighlightPolicy.previewScreens(highlight).map((screen, index) => (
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
          {isLatestRelease && <LatestReleaseCopy locale={locale} />}
        </HStack>
      )}
    </SplitLayout>
  );
}

function LatestReleaseCopy({ locale }: { locale: Locale }) {
  const labels = getMessages(locale).patchNotes;
  return (
    <CopyUpdateSummary
      text={UpdatePolicy.formatStoreNotes(latestRelease, locale)}
      labels={{
        copySummary: labels.copySummary,
        summaryCopied: labels.summaryCopied,
        copySummaryFallback: labels.copySummaryFallback,
        updateSummary: labels.updateSummary,
      }}
    />
  );
}

export function ArchivedUpdate({ locale, update }: UpdateEntryProps) {
  const labels = getMessages(locale).patchNotes;
  const { title, description } = UpdatePolicy.headline(update, locale);
  const isLatestRelease = UpdatePolicy.isLatestRelease(update, latestRelease);
  const highlight = ReleaseHighlightPolicy.forUpdate(update, releaseHighlights);
  return (
    <details
      id={update.id}
      data-filterable
      data-update-id={update.id}
      data-release-version={update.kind === 'app' ? update.version : undefined}
      className="group/update border-b last:border-b-0"
    >
      <summary className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 py-3.5 text-label sm:grid-cols-[6.5rem_minmax(0,1fr)_auto]">
        <h4>
          {update.kind === 'app' ? update.version : labels.serviceUpdate}
          {isLatestRelease && <Badge className="ml-2">{labels.latest}</Badge>}
        </h4>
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
        {isLatestRelease && <LatestReleaseCopy locale={locale} />}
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
