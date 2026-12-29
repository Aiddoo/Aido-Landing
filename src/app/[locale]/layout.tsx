import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';

import { englishDisplayFont, koreanDisplayFont } from '@/components/fonts/font-assets';
import { FontPreload } from '@/components/fonts/font-preload';
import { HashFocus } from '@/components/navigation/hash-focus';
import { SiteIdentityData } from '@/components/seo/site-identity-data';
import { getAnalyticsConfig } from '@/features/analytics/apis/analytics-config.server';
import { AnalyticsProvider } from '@/features/analytics/components/analytics-provider';
import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { APP_STORE_ID, SEARCH_ROBOTS, SITE_NAME, SITE_URL } from '@/lib/seo';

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
  const { analyticsConsent } = getMessages(locale);
  const analyticsConfig = getAnalyticsConfig();
  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <FontPreload href={locale === 'ko' ? koreanDisplayFont : englishDisplayFont} />
        <HashFocus />
        <SiteIdentityData locale={locale} />
        <ThemeProvider attribute="class" disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {analyticsConfig.providers.length > 0 && (
          <AnalyticsProvider locale={locale} labels={analyticsConsent} config={analyticsConfig} />
        )}
      </body>
    </html>
  );
}
