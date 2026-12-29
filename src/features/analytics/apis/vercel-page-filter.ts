import type { BeforeSend } from '@vercel/analytics';

import type { Locale } from '@/i18n/config';

import { AnalyticsPolicy } from '../domains/analytics.model';

/** Vercel은 실제 주소를 보낸다. 초대 코드와 임의 쿼리를 지우고, 모르는 경로와 연속된 같은 페이지뷰는 버린다. */
export function createVercelPageFilter(fallbackLocale: Locale) {
  let previousPageView = '';
  const beforeSend: BeforeSend = (event) => {
    const page = AnalyticsPolicy.toPage(event.url, fallbackLocale);
    if (page === null) return null;
    if (event.type === 'pageview') {
      if (page.location === previousPageView) return null;
      previousPageView = page.location;
    }
    return { ...event, url: page.location };
  };

  function reset() {
    previousPageView = '';
  }

  return { beforeSend, reset };
}
