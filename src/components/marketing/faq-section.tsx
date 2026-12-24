import { ChevronDown } from 'lucide-react';

import { SplitSection } from '@/components/layout/section';
import { StructuredData } from '@/components/seo/structured-data';
import { Doodle } from '@/components/sketch/doodle';
import { VStack } from '@/components/ui/layout';
import { languageTags, type Locale } from '@/i18n/config';

export interface FaqSectionProps {
  locale: Locale;
  title: string;
  items: readonly { question: string; answer: string }[];
  id?: string;
}

/** 자주 묻는 질문과 같은 내용의 FAQPage. 기본 details라 닫힌 답도 처음 HTML에 들어 있다. */
export function FaqSection({ locale, title, items, id }: FaqSectionProps) {
  return (
    <SplitSection
      id={id}
      title={title}
      aside={<Doodle name="cat" className="hidden w-33 -rotate-6 lg:block" />}
    >
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: languageTags[locale],
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }}
      />
      <VStack render={<ul />}>
        {items.map((item) => (
          <li key={item.question} className="sketch-rule">
            <details data-slot="faq-item" className="group">
              <summary className="flex min-h-16 items-center justify-between gap-4 py-2.5 text-body-lg font-bold">
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-[rotate] duration-150 group-open:rotate-180"
                />
              </summary>
              <p className="pr-9 pb-6 text-muted-foreground">{item.answer}</p>
            </details>
          </li>
        ))}
      </VStack>
    </SplitSection>
  );
}
