import type { LegalDocumentId } from '@/features/legal/data/legal-documents';

import type { Localized } from '../config';

export type LegalMessages = {
  legal: {
    contentsLabel: string;
    documents: Record<LegalDocumentId, { title: string; description: string; linkLabel: string }>;
  };
};

export const legalMessages: Localized<LegalMessages> = {
  ko: {
    legal: {
      contentsLabel: '목차',
      documents: {
        terms: {
          title: '이용약관',
          description:
            'Aido 서비스 이용 조건, 결제 및 자동 갱신, 이용자 권리와 책임을\u00a0안내합니다.',
          linkLabel: '이용약관 보기',
        },
        privacy: {
          title: '개인정보처리방침',
          description: 'Aido 서비스 이용 시 처리되는 개인정보에 대해\u00a0안내합니다.',
          linkLabel: '개인정보처리방침 보기',
        },
        'account-deletion': {
          title: '계정 삭제 요청',
          description:
            '아이두 계정을 앱에서 삭제하는 방법과 앱 없이 이메일로 삭제를 요청하는 방법, 삭제·보관되는 정보를\u00a0안내합니다.',
          linkLabel: '계정 삭제 방법 보기',
        },
      },
    },
  },
  en: {
    legal: {
      contentsLabel: 'Contents',
      documents: {
        terms: {
          title: 'Terms of Service',
          description: 'Usage terms, subscription conditions, and user rights for\u00a0Aido.',
          linkLabel: 'View Terms of Service',
        },
        privacy: {
          title: 'Privacy Policy',
          description: 'How Aido collects, uses, stores, and protects your personal\u00a0data.',
          linkLabel: 'View Privacy Policy',
        },
        'account-deletion': {
          title: 'Account deletion',
          description:
            'How to delete your Aido account in the app or request deletion by email without the app, and what data is deleted or\u00a0kept.',
          linkLabel: 'See how to delete your account',
        },
      },
    },
  },
};
