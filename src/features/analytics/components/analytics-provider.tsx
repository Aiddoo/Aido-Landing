'use client';

import Script from 'next/script';
import { Suspense, useRef, useState, useSyncExternalStore } from 'react';

import { useHydrated } from '@/hooks/use-hydrated';
import type { Locale } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';

import {
  browserConsentPlatform,
  type ConsentStore,
  createConsentStore,
  privacyOptOut,
} from '../apis/consent-store';
import { googleTagUrl } from '../apis/google-tag';
import type { AnalyticsConfig } from '../domains/analytics.model';
import type { ConsentChoice } from '../domains/consent.model';
import { useAnalyticsRuntime } from '../hooks/use-analytics-runtime';
import { useAnalyticsSettingsOpen } from '../hooks/use-analytics-settings';
import { AnalyticsConsentCard } from './analytics-consent-card';

export type AnalyticsProviderProps = {
  locale: Locale;
  labels: MessageCatalog['analyticsConsent'];
  config: AnalyticsConfig;
};

export function AnalyticsProvider({ locale, labels, config }: AnalyticsProviderProps) {
  const [store] = useState(() => createConsentStore(browserConsentPlatform));
  const consent = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const isHydrated = useHydrated();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hasStorageError, setHasStorageError] = useState(false);
  const returnFocus = useRef<HTMLElement>(null);
  const isConsentRequired = config.providers.some((provider) => provider.id === 'ga4');
  const isCardOpen = isConsentRequired && isHydrated && (isSettingsOpen || consent === 'pending');

  useAnalyticsSettingsOpen(() => {
    returnFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIsSettingsOpen(true);
  });

  function closeSettings() {
    setIsSettingsOpen(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  }

  function choose(choice: ConsentChoice) {
    const isSaved = store.choose(choice);
    setHasStorageError(!isSaved);
    if (isSaved) closeSettings();
  }

  return (
    <>
      <Suspense fallback={null}>
        <AnalyticsRuntime config={config} locale={locale} store={store} />
      </Suspense>
      {isCardOpen && (
        <AnalyticsConsentCard
          labels={labels}
          locale={locale}
          privacyOptOut={privacyOptOut()}
          storageError={hasStorageError}
          onChoose={choose}
          onClose={isSettingsOpen ? closeSettings : undefined}
          className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-50 outline-none sm:right-auto sm:bottom-4 sm:left-4 sm:w-sm"
        />
      )}
    </>
  );
}

type AnalyticsRuntimeProps = { config: AnalyticsConfig; locale: Locale; store: ConsentStore };

function AnalyticsRuntime({ config, locale, store }: AnalyticsRuntimeProps) {
  const isGoogleTagRequested = useAnalyticsRuntime(config, locale, store);
  const google = config.providers.find((provider) => provider.id === 'ga4');
  if (!isGoogleTagRequested || google === undefined) return null;
  return <Script src={googleTagUrl(google.measurementId)} strategy="lazyOnload" />;
}
