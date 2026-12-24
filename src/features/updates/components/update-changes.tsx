import { cva } from 'class-variance-authority';

import { Grid, VStack, type VStackProps } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { keepPhrasesTogether } from '@/lib/keep-phrases-together';

import type { UpdateNote } from '../domains/update.model';

const categoryLabelVariants = cva(
  '-ml-1 inline-block bg-[linear-gradient(transparent_36%,var(--marker)_36%_78%,transparent_78%)] px-1 font-display text-[1.4375rem] leading-snug font-bold',
  {
    variants: {
      category: {
        features: '[--marker:var(--crayon-yellow)]',
        improvements: '[--marker:var(--crayon-blue)]',
        bugFixes: '[--marker:var(--crayon-pink)]',
      },
    },
  },
);

export type UpdateChangesProps = Omit<VStackProps, 'children' | 'render'> & {
  locale: Locale;
  update: UpdateNote;
  /** 바로 위 제목의 다음 단계 */
  headingLevel: 'h3' | 'h5';
};

/** 바뀐 내용을 새 기능·개선·수정으로 나눠 보여 준다. */
export function UpdateChanges({
  locale,
  update,
  headingLevel: Heading,
  ...props
}: UpdateChangesProps) {
  const labels = getMessages(locale).patchNotes;
  if (update.categories.length === 0) return <p>{labels.initialNote}</p>;
  return (
    <VStack gap={6} {...props}>
      {update.categories.map((category) => (
        <Grid
          key={category.type}
          data-filterable
          data-category={category.type}
          className="gap-x-5 gap-y-2 sm:grid-cols-[6.5rem_minmax(0,1fr)]"
        >
          <Heading>
            <span className={categoryLabelVariants({ category: category.type })}>
              {labels.categories[category.type]}
            </span>
          </Heading>
          <VStack render={<ul />} gap={3}>
            {category.items.map((item) => (
              <li key={item.ko}>
                {item.title && <strong className="block">{item.title[locale]}</strong>}
                <span className={item.title && 'text-muted-foreground'}>
                  {keepPhrasesTogether(item[locale])}
                </span>
              </li>
            ))}
          </VStack>
        </Grid>
      ))}
    </VStack>
  );
}
