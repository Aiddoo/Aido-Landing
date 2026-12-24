import { readFile } from 'node:fs/promises';

import { Window } from 'happy-dom';

import type { Locale } from '@/i18n/config';
import { type PublicPath, publicPaths } from '@/lib/public-routes';

const BUILD = '.next';

/** 색인을 허용한 페이지. 초대 화면은 링크를 받은 사람만 본다. */
export const indexedPaths = publicPaths.filter((path) => path !== '/invite');

/** 줄바꿈을 막으려고 넣은 공백은 보통 공백으로 읽는다. */
const plain = (text: string) => text.replaceAll('\u00a0', ' ');

export const readBuild = (file: string) => readFile(`${BUILD}/${file}`, 'utf8');

export async function readBuildJson(file: string): Promise<unknown> {
  return JSON.parse(await readBuild(file));
}

/** 자바스크립트를 실행하지 않는 방문자와 검색 로봇이 받는 HTML */
export async function readPage(locale: Locale, path: PublicPath) {
  const html = await readBuild(`server/app/${locale}${path}.html`);
  const document = new new Window().DOMParser().parseFromString(html, 'text/html');
  const jsonLd: Record<string, unknown>[] = [
    ...document.querySelectorAll('script[type="application/ld+json"]'),
  ].map((script) => JSON.parse(script.textContent));
  // React가 나중에 끼워 넣으려고 뒤에 둔 숨은 사본은 화면에 없다.
  for (const element of document.querySelectorAll('script, [hidden][id^="S:"]')) element.remove();

  return {
    html,
    document,
    jsonLd,
    text: plain(document.body.textContent),
    alts: [...document.querySelectorAll('[alt], [aria-label]')].map((element) =>
      plain(element.getAttribute('alt') || element.getAttribute('aria-label') || ''),
    ),
    links: [...document.querySelectorAll('a')].map((link) => link.getAttribute('href') ?? ''),
    dates: [...document.querySelectorAll('time')].map((time) => time.getAttribute('datetime')),
    meta: (name: string) =>
      document
        .querySelector(`meta[name="${name}"], meta[property="${name}"]`)
        ?.getAttribute('content') ?? '',
    link: (selector: string) =>
      document.querySelector(`link${selector}`)?.getAttribute('href') ?? '',
  };
}

export type BuiltPage = Awaited<ReturnType<typeof readPage>>;

/** 화면에도 대체 텍스트에도 없는 문구 */
export function missingTexts({ text, alts }: BuiltPage, expected: string[]) {
  return expected.map(plain).filter((item) => !text.includes(item) && !alts.includes(item));
}

/** 한 언어 메시지 안의 모든 문구 */
export function collectTexts(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return typeof value === 'object' && value !== null
    ? Object.values(value).flatMap(collectTexts)
    : [];
}

/** `{ ko, en }`으로 적은 문구만 해당 언어로 고른다. 주소나 화면 이름 같은 값은 건너뛴다. */
export function collectLocalizedTexts(value: unknown, locale: Locale): string[] {
  if (typeof value !== 'object' || value === null) return [];
  if ('ko' in value && 'en' in value) return collectTexts(value[locale]);
  return Object.values(value).flatMap((item) => collectLocalizedTexts(item, locale));
}
