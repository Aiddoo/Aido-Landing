import { defaultLocale, isLocale, type Locale, locales } from './config';

type LanguagePreference = { language: Locale | '*'; quality: number };

function parseLanguageRange(range: string): LanguagePreference[] {
  const [tag = '', weight = 'q=1', ...extra] = range
    .trim()
    .toLowerCase()
    .split(/\s*;\s*/);
  if (extra.length || !/^q=(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/.test(weight)) return [];
  const language = tag.split('-')[0] ?? '';
  const quality = Number(weight.slice(2));
  if (tag === '*') return [{ language: '*', quality }];
  return isLocale(language) ? [{ language, quality }] : [];
}

function localeFromAcceptLanguage(header: string): Locale | undefined {
  const preferences = header.split(',').flatMap(parseLanguageRange);
  const wildcard = locales.find(
    (locale) => !preferences.some(({ language }) => language === locale),
  );

  for (const { language, quality } of preferences.toSorted((a, b) => b.quality - a.quality)) {
    if (quality === 0) break;
    if (language !== '*') return language;
    if (wildcard) return wildcard;
  }
  return undefined;
}

export function getPreferredLocale(input: {
  cookieLocale: string | undefined;
  acceptLanguage: string | null;
}): Locale {
  const cookieLocale = input.cookieLocale?.toLowerCase() ?? '';
  if (isLocale(cookieLocale)) return cookieLocale;
  return localeFromAcceptLanguage(input.acceptLanguage ?? '') ?? defaultLocale;
}
