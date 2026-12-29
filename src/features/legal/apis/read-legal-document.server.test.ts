import { describe, expect, it, vi } from 'vitest';

import { legalDocumentIds } from '../data/legal-documents';
import { LegalDocumentPolicy } from '../domains/legal-document.model';
import { readLegalDocument } from './read-legal-document.server';

vi.mock('server-only', () => ({}));

describe('공개 법적 문서', () => {
  it.each(legalDocumentIds)('%s의 한영 원문은 같은 순서로 조항을 연결한다', async (id) => {
    // Given
    const [korean, english] = await Promise.all([
      readLegalDocument(id, 'ko'),
      readLegalDocument(id, 'en'),
    ]);

    // When
    const ko = LegalDocumentPolicy.parse(korean);
    const en = LegalDocumentPolicy.parse(english);

    // Then
    expect(korean).not.toEqual(english);
    expect(ko.sections.length).toBeGreaterThan(0);
    expect(en.sections.map((section) => section.id)).toEqual(
      ko.sections.map((section) => section.id),
    );
  });

  it('앱에서 여는 국외 이전 조항의 고정 주소는 한 번만 나온다', async () => {
    // Given
    const markdown = await readLegalDocument('privacy', 'ko');

    // When
    const { sections } = LegalDocumentPolicy.parse(markdown);

    // Then
    expect(sections.filter((section) => section.id === 'overseas-transfer')).toHaveLength(1);
  });
});
