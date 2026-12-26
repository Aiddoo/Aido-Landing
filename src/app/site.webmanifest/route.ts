import { defaultLocale } from '@/i18n/config';
import { localizedPath } from '@/lib/public-routes';
import { ANDROID_APP_ID, APP_STORE_ID, getStoreLinks, SITE_NAME } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const { appStore, googlePlay } = getStoreLinks(defaultLocale);

  return Response.json(
    {
      name: SITE_NAME,
      short_name: SITE_NAME,
      start_url: localizedPath(defaultLocale, ''),
      display: 'standalone',
      background_color: '#fcfbfa',
      theme_color: '#ff6b43',
      prefer_related_applications: true,
      related_applications: [
        { platform: 'play', url: googlePlay, id: ANDROID_APP_ID },
        { platform: 'itunes', url: appStore, id: APP_STORE_ID },
      ],
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
}
