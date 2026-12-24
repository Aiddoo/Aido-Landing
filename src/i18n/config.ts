export const locales = ['ko', 'en'] as const;

export type Locale = (typeof locales)[number];
export type Localized<T> = Record<Locale, T>;

/** 날짜 표기와 구조화된 데이터의 inLanguage에 쓰는 BCP 47 태그 */
export const languageTags = { ko: 'ko-KR', en: 'en-US' } as const satisfies Localized<string>;

export const defaultLocale: Locale = 'ko';
export const localeCookieName = 'NEXT_LOCALE';

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
