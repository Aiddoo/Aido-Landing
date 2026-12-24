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

export const UpdatePolicy = {
  toTimeline,
  lastChangedOn,
  anchorId,
  headline,
  formatStoreNotes,
} as const;

/** 앱 업데이트와 서비스 개선을 최신순 한 줄로 합친다. */
function toTimeline(releases: ReleaseNote[], services: ServiceUpdate[]): UpdateNote[] {
  return [
    ...releases.map((release) => ({
      ...release,
      kind: 'app' as const,
      id: anchorId(release),
    })),
    ...services.map((service) => ({ ...service, kind: 'service' as const })),
  ].toSorted((a, b) => b.date.localeCompare(a.date));
}

function lastChangedOn(dates: string[]) {
  return dates.toSorted().at(-1) ?? '';
}

/** 공유한 링크가 끊기지 않도록 형식을 바꾸지 않는다. */
function anchorId({ version }: Pick<ReleaseNote, 'version'>) {
  return `release-${version.replaceAll('.', '-')}`;
}

function headline(update: UpdateContent, locale: Locale) {
  return update.title
    ? { title: update.title[locale], description: update.summary[locale] }
    : { title: update.summary[locale], description: null };
}

/** 웹의 복사 버튼과 스토어 제출에 똑같이 쓰는 문안 */
function formatStoreNotes(release: ReleaseNote, locale: Locale) {
  const lines = release.storeNotes[locale].map((line) => `- ${line}`);
  return [release.summary[locale], '', ...lines].join('\n');
}
