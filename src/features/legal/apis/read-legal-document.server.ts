import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { Locale } from '@/i18n/config';

import { type LegalDocumentId, legalDocuments } from '../data/legal-documents';

const LEGAL_CONTENT_DIR = path.join(process.cwd(), 'src/content/legal');

export function readLegalDocument(id: LegalDocumentId, locale: Locale) {
  const { file } = legalDocuments[id];
  const name = locale === 'ko' ? `${file}.md` : `${file}.${locale}.md`;
  return readFile(path.join(LEGAL_CONTENT_DIR, name), 'utf8');
}
