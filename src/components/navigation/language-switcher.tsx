'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

import { HStack } from '@/components/ui/layout';
import { AnalyticsPolicy } from '@/features/analytics/domains/analytics.model';
import { type Locale, locales } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';
import { getPublicPath, localizedPath, type PublicPath, sanitizeAnchor } from '@/lib/public-routes';
import { sanitizeCampaign } from '@/lib/sanitize-campaign';

export interface LanguageSwitcherProps {
  locale: Locale;
  labels: MessageCatalog['languageSwitcher'];
  path: PublicPath;
}

/** 같은 페이지의 다른 언어로 옮긴다. 캠페인 값과 보고 있던 위치를 함께 가져간다. */
export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<LanguageLinks {...props} />}>
      <CurrentLanguageLinks {...props} />
    </Suspense>
  );
}

function CurrentLanguageLinks(props: LanguageSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hash = useLocationHash(pathname);
  return (
    <LanguageLinks
      {...props}
      path={getPublicPath(pathname) ?? props.path}
      campaign={sanitizeCampaign(new URLSearchParams(searchParams.toString()))}
      hash={hash}
    />
  );
}

interface LanguageLinksProps extends LanguageSwitcherProps {
  campaign?: URLSearchParams;
  hash?: string;
}

function LanguageLinks({
  locale,
  labels,
  path,
  campaign = new URLSearchParams(),
  hash = '',
}: LanguageLinksProps) {
  return (
    <HStack
      render={<nav aria-label={labels.navLabel} />}
      align="center"
      data-slot="language-switcher"
    >
      {locales.map((item) => (
        <Link
          key={item}
          {...AnalyticsPolicy.toAttributes({ name: 'language_switch', target_locale: item })}
          href={{ pathname: localizedPath(item, path), query: Object.fromEntries(campaign), hash }}
          prefetch={false}
          scroll={false}
          lang={item}
          aria-current={item === locale ? 'page' : undefined}
          className="inline-flex min-h-11 items-center px-2 text-caption font-semibold text-muted-foreground hover:text-foreground aria-[current=page]:font-bold aria-[current=page]:text-foreground"
        >
          {labels[item]}
        </Link>
      ))}
    </HStack>
  );
}

/** 페이지를 옮길 때와 주소의 해시가 바뀔 때 다시 읽는다. */
function useLocationHash(pathname: string) {
  const [hash, setHash] = useState('');
  useEffect(() => {
    const update = () => setHash(sanitizeAnchor(window.location.hash));
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [pathname]);
  return hash;
}
