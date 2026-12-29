import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { legalDocuments } from '../data/legal-documents';
import { LegalDocumentPolicy } from './legal-document.model';

function readDocument(name: string) {
  return readFileSync(path.join(process.cwd(), 'src/content/legal', name), 'utf8');
}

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

  it.each(Object.values(legalDocuments))(
    '$file 한영 문서는 조항 수와 고정 주소가 같다',
    ({ file }) => {
      // Given
      const koreanDocument = readDocument(`${file}.md`);
      const englishDocument = readDocument(`${file}.en.md`);

      // When
      const ko = LegalDocumentPolicy.parse(koreanDocument);
      const en = LegalDocumentPolicy.parse(englishDocument);

      // Then
      expect(ko.sections.length).toBeGreaterThan(0);
      expect(en.sections.map((section) => section.id)).toEqual(
        ko.sections.map((section) => section.id),
      );
    },
  );

  it('앱이 여는 개인정보 국외이전 조항 주소를 지킨다', () => {
    // Given
    const markdown = readDocument('privacy-policy.md');

    // When
    const { sections } = LegalDocumentPolicy.parse(markdown);

    // Then
    expect(sections.filter((section) => section.id === 'overseas-transfer')).toHaveLength(1);
  });
});
