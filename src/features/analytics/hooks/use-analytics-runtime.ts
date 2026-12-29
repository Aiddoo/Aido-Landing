'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { match } from 'ts-pattern';

import type { Locale } from '@/i18n/config';

import {
  clearTrackedPage,
  startGoogleAnalytics,
  startVercelAnalytics,
  track,
  trackPageView,
  updateGoogleConsent,
} from '../apis/analytics-tracker';
import { type ConsentStore, privacyOptOut } from '../apis/consent-store';
import { type AnalyticsConfig, AnalyticsPolicy } from '../domains/analytics.model';

/** 경로가 바뀔 때마다 페이지뷰를 한 번 보낸다. 반환값이 true일 때만 gtag.js를 불러온다. */
export function useAnalyticsRuntime(config: AnalyticsConfig, locale: Locale, store: ConsentStore) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const [isGoogleTagRequested, setIsGoogleTagRequested] = useState(false);

  useEffect(() => {
    const page = AnalyticsPolicy.toPage(search === '' ? pathname : `${pathname}?${search}`, locale);
    if (page === null) {
      clearTrackedPage();
      return;
    }
    for (const provider of config.providers)
      match(provider)
        .with({ id: 'ga4' }, ({ measurementId }) => {
          if (privacyOptOut()) return;
          startGoogleAnalytics(measurementId, store.getSnapshot(), page);
          setIsGoogleTagRequested(true);
        })
        .with({ id: 'vercel' }, (vercel) => startVercelAnalytics(vercel, locale))
        .exhaustive();
    trackPageView(page);
  }, [config, locale, store, pathname, search]);

  useEffect(() => store.subscribe(() => updateGoogleConsent(store.getSnapshot())), [store]);

  useEffect(() => {
    document.addEventListener('click', trackAttributedClick);
    return () => document.removeEventListener('click', trackAttributedClick);
  }, []);

  return isGoogleTagRequested;
}

function trackAttributedClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLElement>('[data-analytics]');
  const action = AnalyticsPolicy.parseAttributes(link?.dataset.analytics);
  if (action) track(action);
}
