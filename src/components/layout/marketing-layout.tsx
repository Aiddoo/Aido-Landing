import type { ReactNode } from 'react';

import { DownloadSection } from '@/components/marketing/download-section';
import { CONTENT_ID } from '@/components/navigation/skip-link';
import { VStack, type VStackProps } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import type { PublicPath } from '@/lib/public-routes';

import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

export type MarketingLayoutProps = Omit<VStackProps, 'render' | 'gap' | 'id'> & {
  locale: Locale;
  path: PublicPath;
  children: ReactNode;
};

/** 공개 페이지의 머리글·본문·바닥글. 본문 섹션 사이 간격은 여기 한 곳에서 정한다. */
export function MarketingLayout({ locale, path, children, ...props }: MarketingLayoutProps) {
  return (
    <>
      <SiteHeader locale={locale} path={path} />
      <VStack render={<main />} id={CONTENT_ID} gap="section" className="pt-6" {...props}>
        {children}
      </VStack>
      <SiteFooter locale={locale}>
        <DownloadSection locale={locale} />
      </SiteFooter>
    </>
  );
}
