import type { Locale, Localized } from '@/i18n/config';

export const releaseCategories = ['features', 'improvements', 'bugFixes'] as const;
export type ReleaseCategory = (typeof releaseCategories)[number];

type LocalizedText = Localized<string>;

type UpdateItem = LocalizedText & {
  /** 굵게 앞세우는 기능 이름 */
  title?: LocalizedText;
};

type UpdateContent = {
  date: string;
  /** 짧은 제목. 없으면 요약을 제목으로 쓴다. */
  title?: LocalizedText;
  summary: LocalizedText;
  categories: { type: ReleaseCategory; items: UpdateItem[] }[];
};

export type ReleaseNote = UpdateContent & {
  version: string;
  /** 스토어 ‘새로운 기능’에 넣은 줄. 요약과 합쳐 500자를 넘지 않는다. */
  storeNotes: Localized<string[]>;
};

export type ServiceUpdate = UpdateContent & { id: string };

export type ReviewSubmission = Pick<ReleaseNote, 'version' | 'summary'> & { submittedOn: string };

export type UpdateNote =
  | (ReleaseNote & { kind: 'app'; id: string })
  | (ServiceUpdate & { kind: 'service' });

export interface UpdateMonth {
  month: string;
  updates: readonly UpdateNote[];
}

const RECENT_COUNT = 4;

export function toTimeline(
  releases: readonly ReleaseNote[],
  services: readonly ServiceUpdate[],
): UpdateNote[] {
  const apps = releases.map<UpdateNote>((release) => ({
    ...release,
    kind: 'app',
    id: anchorId(release),
  }));
  const changes = services.map<UpdateNote>((service) => ({ ...service, kind: 'service' }));
  return [...apps, ...changes].toSorted((a, b) => b.date.localeCompare(a.date));
}

export function archive(timeline: readonly UpdateNote[]) {
  const recent = timeline.slice(0, RECENT_COUNT);
  const older = timeline.slice(RECENT_COUNT);
  const months = Map.groupBy(older, (update) => update.date.slice(0, 7));
  return {
    recent,
    months: Array.from(months, ([month, updates]): UpdateMonth => ({ month, updates })),
    publishedOn: timeline.at(-1)?.date,
  };
}

export function isLatestRelease(update: UpdateNote, latest: ReleaseNote) {
  return update.kind === 'app' && update.version === latest.version;
}

export function metaDescription(release: ReleaseNote, locale: Locale, template: string) {
  return template
    .replace('{version}', () => release.version)
    .replace('{summary}', () => release.summary[locale]);
}

/** 공유한 링크가 끊기지 않도록 형식을 바꾸지 않는다. */
export function anchorId({ version }: Pick<ReleaseNote, 'version'>) {
  return `release-${version.replaceAll('.', '-')}`;
}

export function headline(update: UpdateContent, locale: Locale) {
  return update.title
    ? { title: update.title[locale], description: update.summary[locale] }
    : { title: update.summary[locale], description: null };
}

/** 웹의 복사 버튼과 스토어 제출에 똑같이 쓰는 문안 */
export function formatStoreNotes(release: ReleaseNote, locale: Locale) {
  const lines = release.storeNotes[locale].map((line) => `- ${line}`);
  return [release.summary[locale], '', ...lines].join('\n');
}

export const UpdatePolicy = {
  toTimeline,
  archive,
  isLatestRelease,
  metaDescription,
  anchorId,
  headline,
  formatStoreNotes,
};
