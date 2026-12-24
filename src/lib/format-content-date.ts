import { languageTags, type Locale } from '@/i18n/config';

export function formatContentDate(date: string, locale: Locale, monthOnly = false) {
  return new Intl.DateTimeFormat(languageTags[locale], {
    year: 'numeric',
    month: 'long',
    ...(monthOnly ? {} : { day: 'numeric' }),
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
