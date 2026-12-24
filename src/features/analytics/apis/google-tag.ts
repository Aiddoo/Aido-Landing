import type { AnalyticsPage } from '../domains/analytics.model';
import type { GoogleConsentUpdate, googleConsentDefault } from '../domains/consent.model';

type GoogleParameters = Record<string, string | boolean>;
type GoogleCommand =
  | ['consent', 'default', typeof googleConsentDefault]
  | ['consent', 'update', GoogleConsentUpdate]
  | ['js', Date]
  | ['config', string, GoogleParameters]
  | ['set', GoogleParameters]
  | ['event', string, GoogleParameters];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...command: GoogleCommand) => void;
  }
}

export function googleTagUrl(measurementId: string) {
  return `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
}

/** gtag.js는 배열이 아니라 IArguments로 쌓은 명령만 처리한다. */
export function getGoogleTag() {
  window.dataLayer ??= [];
  window.gtag ??= function () {
    window.dataLayer?.push(arguments);
  };
  return window.gtag;
}

export function googlePageParameters(page: AnalyticsPage): GoogleParameters {
  return {
    page_location: page.location,
    page_path: page.path,
    page_type: page.type,
    site_locale: page.locale,
    ...(page.featureSlug ? { feature_slug: page.featureSlug } : {}),
  };
}

/** Cookie Store가 없는 브라우저에서도 동의 철회 즉시 GA 쿠키를 지운다. */
export function clearAnalyticsCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim() ?? '';
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of ['', `;domain=${window.location.hostname}`, ';domain=.aido.kr']) {
      document.cookie = `${name}=;path=/;max-age=0${domain};SameSite=Lax`;
    }
  }
}
