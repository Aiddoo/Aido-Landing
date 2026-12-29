import { languageTags, type Locale } from '@/i18n/config';
import { localizedPath, type IndexablePath } from '@/lib/public-routes';
import { SITE_URL, structuredDataIds } from '@/lib/seo';

import { StructuredData } from './structured-data';

export interface WebPageDataProps {
  locale: Locale;
  path: IndexablePath;
  /** 여러 항목을 모아 둔 페이지는 CollectionPage로 알린다. */
  type?: 'WebPage' | 'CollectionPage';
  name: string;
  description: string;
  /** YYYY-MM-DD. 화면과 사이트맵의 수정일과 같은 값을 쓴다. */
  dateModified: string;
  datePublished?: string;
}

/** 색인할 페이지의 설명과 수정일을 검색 엔진에 알린다. */
export function WebPageData({
  locale,
  path,
  type = 'WebPage',
  datePublished,
  ...page
}: WebPageDataProps) {
  const url = `${SITE_URL}${localizedPath(locale, path)}`;
  return (
    <>
      <link rel="describedby" href="/llms.txt" />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': type,
          '@id': `${url}#webpage`,
          url,
          ...page,
          ...(datePublished && { datePublished }),
          inLanguage: languageTags[locale],
          isPartOf: { '@id': structuredDataIds.website },
          about: { '@id': structuredDataIds.app },
        }}
      />
    </>
  );
}
