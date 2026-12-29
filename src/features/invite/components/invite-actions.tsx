'use client';

import type { Locale } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';

import { type InviteCode, InvitePolicy, type InvitePreviewState } from '../domains/invite.model';
import { InviteCodeCopy } from './invite-code-copy';
import { InviteQueryBoundary } from './invite-query-boundary';
import { InviteReceipt } from './invite-receipt';
import { InviteStoreLinks } from './invite-store-links';

export interface InviteActionsProps {
  locale: Locale;
  labels: MessageCatalog['invite'];
  storeButtons: MessageCatalog['storeButtons'];
  code: InviteCode | null;
}

export function InviteActions({ locale, labels, storeButtons, code }: InviteActionsProps) {
  function renderControls(shareableCode: InviteCode | null) {
    return (
      <>
        <InviteCodeCopy labels={labels} code={shareableCode} />
        <InviteReceipt.Divider />
        <InviteStoreLinks locale={locale} content={storeButtons} code={shareableCode} />
      </>
    );
  }

  if (code === null) return renderControls(null);

  const renderPreview = (state: InvitePreviewState) =>
    renderControls(InvitePolicy.shareableCode(state, code));

  return (
    <InviteQueryBoundary
      code={code}
      pendingFallback={renderPreview({ status: 'pending' })}
      rejectedFallback={() => renderPreview({ status: 'renderError' })}
    >
      {renderPreview}
    </InviteQueryBoundary>
  );
}
