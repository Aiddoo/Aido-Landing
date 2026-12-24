import { test as base, type Page } from '@playwright/test';

import {
  CONSENT_KEY,
  CONSENT_MAX_AGE,
  type ConsentChoice,
} from '@/features/analytics/domains/consent.model';

interface VendorScripts {
  google?: string;
  vercel?: string;
}

/** 분석 공급자 스크립트를 바꿔치기해 로컬 404와 실제 수집 요청을 모두 막는다. */
export async function stubAnalyticsVendors(
  page: Page,
  { google = '', vercel = '' }: VendorScripts = {},
) {
  await page.route('https://www.googletagmanager.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: google }),
  );
  await page.route('**/_vercel/insights/script.js', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: vercel }),
  );
}

export async function storeConsent(page: Page, choice: ConsentChoice) {
  await page.addInitScript(
    ({ key, maxAge, choice }) =>
      localStorage.setItem(key, JSON.stringify({ choice, expiresAt: Date.now() + maxAge })),
    { key: CONSENT_KEY, maxAge: CONSENT_MAX_AGE, choice },
  );
}

/** 쿠키 안내를 이미 거부해 화면이 가려지지 않은 방문자 */
export const test = base.extend({
  page: async ({ page }, provide) => {
    await stubAnalyticsVendors(page);
    await storeConsent(page, 'rejected');
    await provide(page);
  },
});

/** 콘솔 오류와 처리하지 못한 예외를 모은다. */
export function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}
