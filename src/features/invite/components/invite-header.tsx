import Link from 'next/link';

import { BrandLogo } from '@/components/marketing/brand-logo';
import { SkipLink } from '@/components/navigation/skip-link';
import { HStack, ReadableContent } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { localizedPath } from '@/lib/public-routes';

export interface InviteHeaderProps {
  locale: Locale;
  brandLabel: string;
  skipLabel: string;
}

/** 언어를 바꾸면 주소의 코드를 잃으므로 언어 전환을 두지 않는다. 언어는 proxy가 정한다. */
export function InviteHeader({ locale, brandLabel, skipLabel }: InviteHeaderProps) {
  return (
    <>
      <SkipLink>{skipLabel}</SkipLink>
      <header className="sketch-rule bg-card">
        <ReadableContent
          render={<HStack align="center" justify="between" gap={3} />}
          gutter="card"
          className="h-16 lg:h-18"
        >
          <Link href={localizedPath(locale, '')} prefetch={false}>
            <BrandLogo locale={locale} />
          </Link>
          <p className="text-label font-bold">{brandLabel}</p>
        </ReadableContent>
      </header>
    </>
  );
}
