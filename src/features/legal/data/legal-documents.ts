import type { IndexablePath } from '@/lib/public-routes';

type LegalDocument = {
  path: IndexablePath;
  /** src/content/legal/{file}.md와 {file}.en.md */
  file: string;
  /** 문서 끝에서 이어 보여 줄 문서 */
  related: LegalDocumentId;
  /** 공개한 문안을 실제로 바꾼 날. 시행일과 다를 수 있다. */
  updatedAt: string;
};

export const legalDocumentIds = ['terms', 'privacy', 'account-deletion'] as const;
export type LegalDocumentId = (typeof legalDocumentIds)[number];

export const legalDocuments = {
  terms: {
    path: '/terms',
    file: 'terms-of-service',
    related: 'privacy',
    updatedAt: '2026-12-28',
  },
  privacy: {
    path: '/privacy',
    file: 'privacy-policy',
    related: 'terms',
    updatedAt: '2026-12-28',
  },
  'account-deletion': {
    path: '/account-deletion',
    file: 'account-deletion',
    related: 'privacy',
    updatedAt: '2026-12-28',
  },
} as const satisfies Record<LegalDocumentId, LegalDocument>;
