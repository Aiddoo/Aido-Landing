import type { ReleaseCategory } from '@/features/updates/domains/update.model';

import type { Localized } from '../config';

export type UpdatesMessages = {
  patchNotes: {
    title: string;
    /** 검색 결과·공유 제목. 화면 제목(title)과 달리 서비스 이름을 넣는다. */
    metaTitle: string;
    description: string;
    /** 검색 결과 설명. {version}·{summary}에 최신 앱 출시를 넣어 배포마다 새 소식이 보이게 한다. */
    metaDescription: string;
    updatedLabel: string;
    serviceUpdate: string;
    noAppUpdateNeeded: string;
    updateSummary: string;
    copySummary: string;
    summaryCopied: string;
    copySummaryFallback: string;
    filterLabel: string;
    filterAll: string;
    categories: Record<ReleaseCategory, string>;
    latest: string;
    submitted: string;
    closingNote: string;
    archiveTitle: string;
    archiveDescription: string;
    releaseCount: string;
    releaseCountOne: string;
    initialNote: string;
    highlightsTitle: string;
    highlightsLink: string;
  };
  releaseHighlights: {
    breadcrumbLabel: string;
    releasedLabel: string;
    contentsLabel: string;
    freeLabel: string;
    premiumLabel: string;
    featureLabel: string;
    allNotesTitle: string;
    allNotesDescription: string;
    allNotesLink: string;
    older: string;
    newer: string;
  };
};

export const updatesMessages: Localized<UpdatesMessages> = {
  ko: {
    patchNotes: {
      title: '패치노트',
      metaTitle: '아이두 패치노트: 앱 업데이트와 개선 기록',
      description:
        '아이두가 조금씩 달라지고 있어요. 앱 업데이트와, 따로 설치할 필요\u00a0없는 서비스\u00a0개선 소식을\u00a0모았어요.',
      metaDescription:
        '아이두의 앱 업데이트와 서비스 개선을 모두 모았어요. 최신 v{version}: {summary}',
      updatedLabel: '최근 수정일',
      serviceUpdate: '서비스 개선',
      noAppUpdateNeeded: '앱을 따로 업데이트하지 않아도 적용돼요.',
      updateSummary: '업데이트 요약',
      copySummary: '요약 복사',
      summaryCopied: '요약을 복사했어요.',
      copySummaryFallback: '아래 문구를 선택해 직접 복사해 주세요. 줄바꿈도 함께\u00a0복사돼요.',
      filterLabel: '종류별로 보기',
      filterAll: '전체',
      categories: { features: '새 기능', improvements: '개선', bugFixes: '수정' },
      latest: '최신',
      submitted: '심사 제출',
      archiveTitle: '지난 업데이트',
      archiveDescription:
        '앱 업데이트와 서비스 개선을 월별로 모아뒀어요. 궁금한 기록을\u00a0펼쳐보세요.',
      releaseCount: '업데이트 {count}개',
      releaseCountOne: '업데이트 1개',
      initialNote: '아이두의 첫 번째 출시 기록이에요. 함께 시작해주셔서\u00a0고마워요.',
      closingNote: '더 좋은 하루를 위해, 조금씩 다듬고 있어요.',
      highlightsTitle: '주요 업데이트를 버전별로 살펴보세요',
      highlightsLink: '{version} 새 기능을 화면으로 보기',
    },
    releaseHighlights: {
      breadcrumbLabel: '패치노트',
      releasedLabel: '출시일',
      contentsLabel: '이번 업데이트 한눈에 보기',
      freeLabel: '무료',
      premiumLabel: '프리미엄',
      featureLabel: '기능',
      allNotesTitle: '바뀐 점을 모두 보고 싶다면',
      allNotesDescription: '고친 문제와 작은 개선까지 패치노트에 빠짐없이\u00a0적어\u00a0뒀어요.',
      allNotesLink: '전체 패치노트 보기',
      older: '이전 버전',
      newer: '다음 버전',
    },
  },
  en: {
    patchNotes: {
      title: 'Patch Notes',
      metaTitle: 'Aido patch notes: app updates and improvements',
      description:
        'Aido keeps getting a little better. Catch up on app updates and on service improvements that need no new\u00a0installation.',
      metaDescription:
        'Every Aido app update and service improvement in one place. Latest v{version}: {summary}',
      updatedLabel: 'Last updated',
      serviceUpdate: 'Service improvements',
      noAppUpdateNeeded: 'These changes apply without an app\u00a0update.',
      updateSummary: 'Update summary',
      copySummary: 'Copy summary',
      summaryCopied: 'Summary copied.',
      copySummaryFallback: 'Select the text below and copy it manually. Line breaks are included.',
      filterLabel: 'Filter by type',
      filterAll: 'All',
      categories: { features: 'New', improvements: 'Improved', bugFixes: 'Fixed' },
      latest: 'Latest',
      submitted: 'Submitted for review',
      archiveTitle: 'Earlier updates',
      archiveDescription:
        'Explore app updates and service improvements by month. Open a record to see what\u00a0changed.',
      releaseCount: '{count} updates',
      releaseCountOne: '1 update',
      initialNote:
        "This is Aido's very first release. Thanks for taking the first step with\u00a0us.",
      closingNote: 'We keep making little improvements for better days.\u00a0🐾',
      highlightsTitle: 'Explore highlights by version',
      highlightsLink: 'See what’s new in {version}',
    },
    releaseHighlights: {
      breadcrumbLabel: 'Patch Notes',
      releasedLabel: 'Released',
      contentsLabel: 'In this update',
      freeLabel: 'Free',
      premiumLabel: 'Premium',
      featureLabel: 'Feature',
      allNotesTitle: 'Want every change?',
      allNotesDescription:
        'The patch notes list every fix and small improvement in this\u00a0update.',
      allNotesLink: 'Read the full patch notes',
      older: 'Older release',
      newer: 'Newer release',
    },
  },
};
