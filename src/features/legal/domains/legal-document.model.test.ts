import { describe, expect, it } from 'vitest';

import { LegalDocumentPolicy } from './legal-document.model';

describe('LegalDocumentPolicy.parse', () => {
  it('머리말과 조항을 나누고 구분선과 문서 제목은 버린다', () => {
    // Given
    const markdown = [
      '# 이용약관',
      '',
      '**시행일: 2026년 4월 19일**',
      '',
      '---',
      '',
      '## 제1조 (목적)',
      '',
      '목적을 정합니다.',
      '',
      '### 1-1. 세부',
      '',
      '---',
      '',
      '## 제2조 (국외이전) {#overseas-transfer}',
      '',
      '이전합니다.',
    ].join('\n');

    // When
    const content = LegalDocumentPolicy.parse(markdown);

    // Then
    expect(content).toEqual({
      preface: '**시행일: 2026년 4월 19일**',
      sections: [
        { id: 'section-1', title: '제1조 (목적)', body: '목적을 정합니다.\n\n### 1-1. 세부' },
        { id: 'overseas-transfer', title: '제2조 (국외이전)', body: '이전합니다.' },
      ],
    });
  });

  it('조항이 없으면 머리말만 남긴다', () => {
    // Given
    const markdown = '# 제목\n\n본문';

    // When
    const content = LegalDocumentPolicy.parse(markdown);

    // Then
    expect(content).toEqual({ preface: '본문', sections: [] });
  });
});
