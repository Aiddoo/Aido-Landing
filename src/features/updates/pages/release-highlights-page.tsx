import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { SplitSection } from '@/components/layout/section';
import { UpdatedAt } from '@/components/layout/updated-at';
import { ComparisonTable } from '@/components/marketing/comparison-table';
import { ScreenFigure } from '@/components/media/screen-figure';
import { TextLink } from '@/components/navigation/text-link';
import { WebPageData } from '@/components/seo/web-page-data';
import { CalendarLeaf } from '@/components/sketch/calendar-leaf';
import type { CrayonTone } from '@/components/sketch/crayon-tone';
import { Doodle } from '@/components/sketch/doodle';
import { buttonVariants } from '@/components/ui/button-variants';
import { Centered, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { formatContentDate } from '@/lib/format-content-date';

import { HighlightSectionCard } from '../components/highlight-section-card';
import { ReleaseScreen } from '../components/release-screen';
import { releaseHighlights } from '../data/release-highlights';
import { type ReleaseHighlight, ReleaseHighlightPolicy } from '../domains/release-highlight.model';
import type { ReleaseNote } from '../domains/update.model';

const PLANS_ID = 'plans';
const SECTION_TONES: CrayonTone[] = ['blue', 'lavender', 'pink', 'yellow', 'mint'];

interface HighlightProps {
  locale: Locale;
  highlight: ReleaseHighlight;
}

export interface ReleaseHighlightsPageProps extends HighlightProps {
  release: ReleaseNote;
}

/** 큰 앱 업데이트를 실제 화면과 함께 소개한다. 전체 변경 목록은 패치노트가 맡는다. */
export function ReleaseHighlightsPage({ locale, highlight, release }: ReleaseHighlightsPageProps) {
  const { releaseHighlights: labels, patchNotes } = getMessages(locale);
  const { older, newer } = ReleaseHighlightPolicy.neighbors(highlight, releaseHighlights);

  return (
    <MarketingLayout locale={locale} path={highlight.path}>
      <WebPageData
        locale={locale}
        path={highlight.path}
        name={highlight.metaTitle[locale]}
        description={highlight.description[locale]}
        datePublished={release.date}
        dateModified={highlight.updatedAt}
      />
      <PageHero
        locale={locale}
        path={highlight.path}
        parents={[{ label: labels.breadcrumbLabel, path: '/patch-notes' }]}
        currentLabel={highlight.version}
        title={highlight.title[locale]}
        description={highlight.description[locale]}
        sceneTone="yellow"
        scene={
          <Centered className="relative h-72 lg:h-full lg:min-h-95">
            <Doodle name="sun" fill="orange" className="absolute top-8 left-[7%] w-24 lg:w-31" />
            <Doodle name="cloud" className="absolute top-11 right-[5%] w-40 lg:w-50" />
            <Doodle name="cloud-small" className="absolute bottom-11 left-[9%] w-35" />
            <CalendarLeaf
              header={formatContentDate(release.date, locale)}
              className="-rotate-4 text-[clamp(3.75rem,6.6vw,5.875rem)]"
            >
              {highlight.version}
            </CalendarLeaf>
          </Centered>
        }
      >
        <HStack wrap="wrap" className="gap-x-5 gap-y-1">
          <UpdatedAt locale={locale} label={labels.releasedLabel} date={release.date} />
          <UpdatedAt locale={locale} label={patchNotes.updatedLabel} date={highlight.updatedAt} />
        </HStack>
      </PageHero>
      <VStack className="gap-8">
        <ReleaseContents locale={locale} highlight={highlight} />
        {highlight.sections.map((section, index) => (
          <HighlightSectionCard
            key={section.id}
            locale={locale}
            section={section}
            tone={SECTION_TONES[index % SECTION_TONES.length] ?? 'blue'}
            visualFirst={index % 2 === 1}
          />
        ))}
      </VStack>
      <ReleasePlansSection locale={locale} highlight={highlight} />
      <SplitSection title={labels.allNotesTitle}>
        <VStack render={<nav aria-label={labels.allNotesTitle} />} align="start" gap={3}>
          {older && (
            <TextLink locale={locale} path={older.path}>
              {labels.older} · {older.version} · {older.title[locale]}
            </TextLink>
          )}
          {newer && (
            <TextLink locale={locale} path={newer.path}>
              {labels.newer} · {newer.version} · {newer.title[locale]}
            </TextLink>
          )}
          <p className="text-muted-foreground">{labels.allNotesDescription}</p>
          <TextLink locale={locale} path="/patch-notes">
            {labels.allNotesLink}
          </TextLink>
        </VStack>
      </SplitSection>
    </MarketingLayout>
  );
}

/** 페이지 안 섹션으로 가는 목차. 해시 링크라 JavaScript 없이 동작한다. */
function ReleaseContents({ locale, highlight }: HighlightProps) {
  const labels = getMessages(locale).releaseHighlights;
  const items = [...highlight.sections, { id: PLANS_ID, navLabel: highlight.plans.navLabel }];
  return (
    <ReadableContent render={<nav aria-label={labels.contentsLabel} />}>
      <HStack render={<ul />} wrap="wrap" className="gap-3">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              {item.navLabel[locale]}
            </a>
          </li>
        ))}
      </HStack>
    </ReadableContent>
  );
}

function ReleasePlansSection({ locale, highlight: { plans } }: HighlightProps) {
  const labels = getMessages(locale).releaseHighlights;
  return (
    <ReadableContent
      id={PLANS_ID}
      render={<section aria-labelledby="plans-title" />}
      className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1fr)_15.5rem]"
    >
      <VStack gap={5}>
        <h2 id="plans-title" className="text-display-md">
          {plans.title[locale]}
        </h2>
        <ComparisonTable
          locale={locale}
          caption={plans.title[locale]}
          labelHeader={labels.featureLabel}
          columns={[labels.freeLabel, labels.premiumLabel]}
          highlightedColumn={1}
          groups={[
            plans.rows.map((row) => ({
              label: row.label[locale],
              values: [row.free[locale], row.premium[locale]],
            })),
          ]}
        />
        <p className="text-caption text-muted-foreground">{plans.note[locale]}</p>
      </VStack>
      <ScreenFigure caption={plans.screen.caption[locale]} className="mx-auto w-62">
        <ReleaseScreen
          locale={locale}
          screen={plans.screen.key}
          alt={plans.screen.alt[locale]}
          sizes="232px"
          className="rotate-2"
        />
      </ScreenFigure>
    </ReadableContent>
  );
}
