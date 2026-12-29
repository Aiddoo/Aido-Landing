import Link from 'next/link';

import { MarketingLayout } from '@/components/layout/marketing-layout';
import { PageHero } from '@/components/layout/page-hero';
import { CatScene } from '@/components/marketing/cat-scene';
import { WebPageData } from '@/components/seo/web-page-data';
import { Doodle } from '@/components/sketch/doodle';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Tape } from '@/components/sketch/tape';
import { buttonVariants } from '@/components/ui/button-variants';
import { ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';

import { readLegalDocument } from '../apis/read-legal-document.server';
import { LegalMarkdown } from '../components/legal-markdown';
import { type LegalDocumentId, legalDocuments } from '../data/legal-documents';
import { LegalDocumentPolicy } from '../domains/legal-document.model';

export interface LegalPageProps {
  locale: Locale;
  document: LegalDocumentId;
}

export async function LegalPage({ locale, document }: LegalPageProps) {
  const { legal } = getMessages(locale);
  const { path, related, updatedAt } = legalDocuments[document];
  const { title, description } = legal.documents[document];
  const { preface, sections } = LegalDocumentPolicy.parse(
    await readLegalDocument(document, locale),
  );
  return (
    <MarketingLayout locale={locale} path={path}>
      <WebPageData
        locale={locale}
        path={path}
        name={title}
        description={description}
        dateModified={updatedAt}
      />
      <PageHero
        locale={locale}
        path={path}
        title={title}
        description={description}
        sceneTone="mint"
        scene={
          <CatScene pose="note">
            <Doodle name="cloud" className="absolute top-8 left-[6%] w-40" />
            <Doodle name="pencil" fill="yellow" className="absolute top-10 right-[9%] w-22" />
          </CatScene>
        }
      >
        <Link
          href={localizedPath(locale, legalDocuments[related].path)}
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          {legal.documents[related].linkLabel}
        </Link>
      </PageHero>
      <ReadableContent className="grid items-start gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,51.75rem)]">
        <nav
          aria-label={legal.contentsLabel}
          className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto lg:block"
        >
          <ol className="text-caption">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex min-h-9 items-center py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <VStack gap={10} className="min-w-0">
          <SketchCard className="px-6 py-7 sm:px-8">
            <Tape />
            <LegalMarkdown label={title}>{preface}</LegalMarkdown>
          </SketchCard>
          {sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id} className="mb-3 font-sans text-title">
                {section.title}
              </h2>
              <LegalMarkdown label={section.title}>{section.body}</LegalMarkdown>
            </section>
          ))}
        </VStack>
      </ReadableContent>
    </MarketingLayout>
  );
}
