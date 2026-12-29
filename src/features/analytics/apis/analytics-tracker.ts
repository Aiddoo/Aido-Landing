import {
  inject as injectVercelAnalytics,
  track as sendVercelEvent,
  pageview as sendVercelPageView,
} from '@vercel/analytics';

import type { Locale } from '@/i18n/config';

import {
  type AnalyticsEvent,
  type AnalyticsPage,
  AnalyticsPolicy,
  type VercelAnalyticsConfig,
} from '../domains/analytics.model';
import {
  type AnalyticsConsent,
  ConsentPolicy,
  googleConsentDefault,
} from '../domains/consent.model';
import { clearAnalyticsCookies, getGoogleTag, googlePageParameters } from './google-tag';
import { createVercelPageFilter } from './vercel-page-filter';

let googleStarted = false;
let googleConsent: AnalyticsConsent = 'pending';
let vercelFilter: ReturnType<typeof createVercelPageFilter> | undefined;
let currentPage: AnalyticsPage | undefined;
let previousLocation = '';

/** 거부 기본값을 먼저 넣고, 저장된 동의가 있으면 config보다 앞서 허용으로 바꾼다. */
export function startGoogleAnalytics(
  measurementId: string,
  consent: AnalyticsConsent,
  page: AnalyticsPage,
) {
  if (googleStarted) return;
  googleStarted = true;
  googleConsent = consent;
  const gtag = getGoogleTag();
  gtag('consent', 'default', googleConsentDefault);
  if (consent === 'accepted') gtag('consent', 'update', ConsentPolicy.toGoogleUpdate(consent));
  gtag('js', new Date());
  previousLocation = AnalyticsPolicy.toReferrer(document.referrer);
  gtag('config', measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_flags: 'SameSite=Lax;Secure',
    page_location: page.location,
    page_referrer: previousLocation,
    ...(new URL(window.location.href).searchParams.get('analytics_debug') === '1'
      ? { debug_mode: true }
      : {}),
  });
}

export function updateGoogleConsent(consent: AnalyticsConsent) {
  if (!googleStarted || consent === googleConsent) return;
  googleConsent = consent;
  window.gtag?.('consent', 'update', ConsentPolicy.toGoogleUpdate(consent));
  if (consent !== 'accepted') clearAnalyticsCookies();
}

export function startVercelAnalytics(config: VercelAnalyticsConfig, locale: Locale) {
  if (vercelFilter) return;
  vercelFilter = createVercelPageFilter(locale);
  injectVercelAnalytics(
    {
      framework: 'next',
      mode: 'production',
      disableAutoTrack: true,
      beforeSend: vercelFilter.beforeSend,
      ...(config.basePath ? { basePath: config.basePath } : {}),
    },
    config.configuration,
  );
}

export function clearTrackedPage() {
  currentPage = undefined;
  previousLocation = '';
  vercelFilter?.reset();
}

export function trackPageView(page: AnalyticsPage) {
  if (currentPage?.location === page.location) return;
  currentPage = page;
  window.gtag?.('set', {
    page_location: page.location,
    page_referrer: previousLocation,
  });
  window.gtag?.('event', 'page_view', {
    ...googlePageParameters(page),
    page_title: document.title,
    page_referrer: previousLocation,
  });
  previousLocation = page.location;
  sendVercelPageView({
    route: page.path,
    path: `${page.path}${new URL(page.location).search}`,
  });
}

export function track(event: AnalyticsEvent) {
  if (!currentPage) return;
  // pushState 직후에는 주소창이 usePathname보다 먼저 바뀐다.
  const livePage = AnalyticsPolicy.toPage(window.location.href, currentPage.locale);
  if (!livePage) {
    clearTrackedPage();
    return;
  }
  if (livePage.location !== currentPage.location) return;

  const allowed = AnalyticsPolicy.eventForPage(currentPage, event);
  if (!allowed) return;
  const { name, ...params } = allowed;
  window.gtag?.('event', name, {
    ...googlePageParameters(currentPage),
    ...params,
    transport_type: 'beacon',
  });
  sendVercelEvent(name, params);
}
