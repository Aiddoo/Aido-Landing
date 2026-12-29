import type { Organization, WebSite, WithContext } from 'schema-dts';

import { languageTags, type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import {
  brandNames,
  INSTAGRAM_URL,
  LINK_HUB_URL,
  SITE_NAME,
  SITE_URL,
  structuredDataIds,
  YOUTUBE_URL,
} from '@/lib/seo';

import { StructuredData } from './structured-data';

export function SiteIdentityData({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const organizationJsonLd: WithContext<Organization> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': structuredDataIds.organization,
    name: messages.footer.companyValue,
    alternateName: getMessages(locale === 'ko' ? 'en' : 'ko').footer.companyValue,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [YOUTUBE_URL, INSTAGRAM_URL, LINK_HUB_URL],
    email: messages.footer.inquiryValue,
  };

  const websiteJsonLd: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    '@id': structuredDataIds.website,
    url: SITE_URL,
    alternateName: brandNames.ko,
    publisher: { '@id': structuredDataIds.organization },
    description: messages.meta.description,
    inLanguage: languageTags[locale],
  };

  return (
    <>
      <StructuredData data={organizationJsonLd} />
      <StructuredData data={websiteJsonLd} />
    </>
  );
}
