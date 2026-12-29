import type { Metadata, Viewport } from 'next';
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
  APP_STORE_ID,
  INSTAGRAM_URL,
  SEARCH_ROBOTS,
  LINK_HUB_URL,
  SITE_NAME,
  SITE_URL,
  structuredDataIds,
  YOUTUBE_URL,
} from '@/lib/seo';

import '../globals.css';

export const viewport = {
  // 머리글 배경(--card)과 같은 색
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#282138' },
  ],
} satisfies Viewport;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  category: 'productivity',
  creator: '레드밴드',
  publisher: '레드밴드',
  manifest: '/site.webmanifest',
  itunes: {
    appId: APP_STORE_ID,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.NAVER_SITE_VERIFICATION
      ? { 'naver-site-verification': process.env.NAVER_SITE_VERIFICATION }
      : undefined,
  },
  robots: SEARCH_ROBOTS,
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = resolveLocale((await params).locale);
  const messages = getMessages(locale);

  const analyticsConfig = getAnalyticsConfig();
  const organizationJsonLd: WithContext<Organization> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': structuredDataIds.organization,
    name: messages.footer.companyValue,
    alternateName: locale === 'ko' ? 'RedBand' : '레드밴드',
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
    alternateName: ['아이두', 'Aido'],
    publisher: { '@id': structuredDataIds.organization },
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
