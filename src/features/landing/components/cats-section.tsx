import { ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { CatPicker } from './cat-picker';
import { HomeGuideLink } from './home-guide-link';

export function CatsSection({ locale }: { locale: Locale }) {
  const { cats } = getMessages(locale).home;
  return (
    <ReadableContent render={<section aria-labelledby="cats-title" />}>
      <CatPicker
        content={cats.picker}
        heading={
          <VStack gap={3}>
            <h2 id="cats-title" className="text-display-md">
              {cats.title}
            </h2>
            <p className="max-w-lg text-muted-foreground">{cats.description}</p>
          </VStack>
        }
        footnote={
          <VStack align="start" gap={2}>
            <p className="text-caption text-muted-foreground">{cats.premiumNote}</p>
            <HomeGuideLink locale={locale} slug="customize">
              {cats.guideLink}
            </HomeGuideLink>
          </VStack>
        }
      />
    </ReadableContent>
  );
}
