import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { patchNotesUpdatedAt, updateNotes } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { UpdatePolicy } from '@/features/updates/domains/update.model';
import { languageTags, type Locale, locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { localizedPath } from '@/lib/public-routes';
import { SITE_URL } from '@/lib/seo';

export const dynamicParams = false;

const MAX_ITEMS = 40;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: RouteContext<'/[locale]/feed.xml'>) {
  const locale = resolveLocale((await params).locale);
  const { meta } = getMessages(locale);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(meta.title)}</title>
<link>${SITE_URL}/${locale}</link>
<description>${escapeXml(meta.description)}</description>
<language>${languageTags[locale]}</language>
<lastBuildDate>${toRssDate(patchNotesUpdatedAt)}</lastBuildDate>
<atom:link href="${SITE_URL}/${locale}/feed.xml" rel="self" type="application/rss+xml"/>
${feedItems(locale).map(toItemXml).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}

type FeedItem = { title: string; description: string; link: string; date: string };

function feedItems(locale: Locale): FeedItem[] {
  const { featureGuides: guideMessages, patchNotes } = getMessages(locale);
  const updates = updateNotes.map((note) => ({
    title:
      note.kind === 'app'
        ? `${note.version}: ${UpdatePolicy.headline(note, locale).title}`
        : patchNotes.serviceUpdate,
    description: note.summary[locale],
    link: `${SITE_URL}${localizedPath(locale, '/patch-notes')}#${note.id}`,
    date: note.date,
  }));
  const highlights = releaseHighlights.map(({ metaTitle, description, path, updatedAt }) => ({
    title: metaTitle[locale],
    description: description[locale],
    link: `${SITE_URL}${localizedPath(locale, path)}`,
    date: updatedAt,
  }));
  const guides = featureGuides.map(({ slug, path, updatedAt }) => ({
    title: guideMessages.guides[slug].title,
    description: guideMessages.guides[slug].cardDescription,
    link: `${SITE_URL}${localizedPath(locale, path)}`,
    date: updatedAt,
  }));
  return [...highlights, ...updates, ...guides]
    .toSorted((a, b) => b.date.localeCompare(a.date))
    .slice(0, MAX_ITEMS);
}

function toItemXml({ title, description, link, date }: FeedItem) {
  return `<item>
<title>${escapeXml(title)}</title>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
<description>${escapeXml(description)}</description>
<pubDate>${toRssDate(date)}</pubDate>
</item>`;
}

function escapeXml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\u00a0', ' ');
}

/** 날짜만 있는 콘텐츠라 한국 시간 자정으로 둔다. */
function toRssDate(date: string) {
  return new Date(`${date}T00:00:00+09:00`).toUTCString();
}
