import { getRssXml } from '@/features/discovery/data/feed';
import { locales } from '@/i18n/config';
import { resolveLocale } from '@/i18n/resolve-locale';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: RouteContext<'/[locale]/feed.xml'>) {
  const locale = resolveLocale((await params).locale);
  return new Response(getRssXml(locale), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
