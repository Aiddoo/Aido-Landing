import { StructuredData } from '@/components/seo/structured-data';
import { latestRelease } from '@/features/updates/data/patch-notes';
import { languageTags, type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import { brandNames, getStoreLinks, SITE_NAME, SITE_URL, structuredDataIds } from '@/lib/seo';

export function MobileApplicationData({ locale }: { locale: Locale }) {
  const { home } = getMessages(locale);
  const { morning, noon, afternoon, evening, night } = home.day;
  const { appStore, googlePlay } = getStoreLinks(locale);

  return (
    <StructuredData
      data={{
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        '@id': structuredDataIds.app,
        name: SITE_NAME,
        alternateName: brandNames.ko,
        url: `${SITE_URL}/${locale}`,
        operatingSystem: 'iOS 16.4+, iPadOS 16.4+, macOS 12+ (Apple silicon), Android 7.0+',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Productivity',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
        installUrl: [appStore, googlePlay],
        description: home.hero.description,
        inLanguage: Object.values(languageTags),
        softwareVersion: latestRelease.version,
        releaseNotes: `${SITE_URL}${localizedPath(locale, '/patch-notes')}`,
        publisher: { '@id': structuredDataIds.organization },
        featureList: [
          noon.description,
          home.calendar.description,
          afternoon.description,
          evening.description,
          night.description,
          morning.description,
          home.devices.description,
        ],
      }}
    />
  );
}
