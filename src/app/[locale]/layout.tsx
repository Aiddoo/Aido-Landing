import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import type { Organization, WebSite, WithContext } from 'schema-dts';

import { englishDisplayFont, koreanDisplayFont } from '@/components/fonts/font-assets';
import { FontPreload } from '@/components/fonts/font-preload';
import { HashFocus } from '@/components/navigation/hash-focus';
import { StructuredData } from '@/components/seo/structured-data';
import { getAnalyticsConfig } from '@/features/analytics/apis/analytics-config.server';
import { AnalyticsProvider } from '@/features/analytics/components/analytics-provider';
import { languageTags, locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import {
  APP_STORE_URL,
  buildSocialMetadata,
  INSTAGRAM_URL,
  LINK_HUB_URL,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_URL,
  YOUTUBE_URL,
} from '@/lib/seo';

type LocaleLayoutProps = LayoutProps<'/[locale]'>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const messages = getMessages(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: messages.meta.title,
      template: `%s | ${SITE_NAME}`,
    },
    description: messages.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ko: '/ko',
        en: '/en',
        'x-default': '/ko',
      },
    },
    ...buildSocialMetadata({
      locale,
      title: messages.meta.openGraphTitle,
      description: messages.meta.openGraphDescription,
      path: '',
    }),
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = resolveLocale((await params).locale);
  const messages = getMessages(locale);

  const analyticsConfig = getAnalyticsConfig();
  const organizationJsonLd: WithContext<Organization> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: messages.footer.companyValue,
    alternateName: locale === 'ko' ? 'RedBand' : '레드밴드',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [YOUTUBE_URL, INSTAGRAM_URL, LINK_HUB_URL, APP_STORE_URL, PLAY_STORE_URL],
    founder: {
      '@type': 'Person',
      name: messages.footer.representativeValue,
    },
    email: messages.footer.inquiryValue,
  };

  const websiteJsonLd: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    alternateName: ['아이두', 'Aido'],
    publisher: { '@id': `${SITE_URL}/#organization` },
    description: messages.meta.description,
    inLanguage: languageTags[locale],
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <FontPreload href={locale === 'ko' ? koreanDisplayFont : englishDisplayFont} />
        <HashFocus />
        <StructuredData data={organizationJsonLd} />
        <StructuredData data={websiteJsonLd} />
        <ThemeProvider attribute="class" disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {analyticsConfig.providers.length > 0 && (
          <AnalyticsProvider
            locale={locale}
            labels={messages.analyticsConsent}
            config={analyticsConfig}
          />
        )}
      </body>
    </html>
  );
}
