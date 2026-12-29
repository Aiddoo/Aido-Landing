import { Box, Grid, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { DOWNLOAD_ID } from '@/lib/public-routes';
import { getDownloadLinks } from '@/lib/seo';

import { CatFigure } from './cat-figure';
import { StoreButtons } from './store-buttons';
import { TodayLeaf } from './today-leaf';

/** 모든 공개 페이지 끝의 앱 내려받기. 머리글의 다운로드 버튼이 여기로 온다. */
export function DownloadSection({ locale }: { locale: Locale }) {
  const { cta, storeButtons } = getMessages(locale);
  return (
    <Grid
      id={DOWNLOAD_ID}
      tabIndex={-1}
      render={<section aria-labelledby="download-title" />}
      align="center"
      className="gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 sm:grid-cols-[13.5rem_minmax(0,1fr)]"
    >
      <Box className="relative w-54 pb-6" aria-hidden="true">
        <TodayLeaf locale={locale} className="w-44 -rotate-4 text-[6.5rem]" />
        <CatFigure pose="hi" sizes="120px" className="absolute -right-2 bottom-0 z-3 w-30" />
      </Box>
      <VStack align="start" gap={6}>
        <h2 id="download-title" className="text-display-lg">
          {cta.titleLineOne}
          <br />
          {cta.titleLineTwo}
        </h2>
        <VStack gap={3}>
          <StoreButtons
            content={storeButtons}
            placement="download"
            links={getDownloadLinks(locale)}
          />
          <p className="text-caption">{cta.closingNote}</p>
        </VStack>
      </VStack>
    </Grid>
  );
}
