import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import { homeUpdatedAt } from '@/features/landing/data/home';
import { patchNotesUpdatedAt, updateNotes } from '@/features/updates/data/patch-notes';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { UpdatePolicy } from '@/features/updates/domains/update.model';
import { languageTags, type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { latestContentDate } from '@/lib/content-date';
import { localizedPath } from '@/lib/public-routes';
import { SITE_URL } from '@/lib/seo';

import { type FeedItem, FeedPolicy } from '../domains/feed.model';

export function getRssXml(locale: Locale) {
  const { meta } = getMessages(locale);
  const { items, updatedAt } = getFeed(locale);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(meta.title)}</title>
<link>${SITE_URL}/${locale}</link>
<description>${escapeXml(meta.description)}</description>
<language>${languageTags[locale]}</language>
<lastBuildDate>${toRssDate(updatedAt)}</lastBuildDate>
<atom:link href="${SITE_URL}/${locale}/feed.xml" rel="self" type="application/rss+xml"/>
${items.map(toItemXml).join('\n')}
</channel>
</rss>
`;
}

function getFeed(locale: Locale) {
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
  return FeedPolicy.select({
    updatedAt: latestContentDate([homeUpdatedAt, patchNotesUpdatedAt]),
    guides,
    highlights,
    updates,
  });
}

function toItemXml({ title, description, link, date }: FeedItem) {
  return `<item>
<title>${escapeXml(title)}</title>
<link>${escapeXml(link)}</link>
<guid isPermaLink="true">${escapeXml(link)}</guid>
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
