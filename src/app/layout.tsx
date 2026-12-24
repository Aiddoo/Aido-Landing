import type { Metadata, Viewport } from 'next';

import { APP_STORE_ID, SEARCH_ROBOTS, SITE_NAME, SITE_URL } from '@/lib/seo';

import './globals.css';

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
  // 값이 없으면 태그를 그리지 않는다.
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

// <html lang>은 언어를 아는 [locale]/layout.tsx가 그린다.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return children;
}
