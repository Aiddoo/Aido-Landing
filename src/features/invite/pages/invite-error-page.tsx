'use client';

import { useInviteErrorContent } from '../components/invite-error-content-provider';
import { InviteGreeting } from '../components/invite-greeting';
import { InviteLayout } from '../components/invite-layout';
import { InviteReceipt } from '../components/invite-receipt';
import { InviteStoreLinks } from '../components/invite-store-links';

/** 초대 화면을 그리다 예상 밖 오류가 났을 때. 확인하지 못한 코드는 스토어 링크에 싣지 않는다. */
export function InviteErrorPage({ onRetry }: { onRetry: () => void }) {
  const { locale, invite, storeButtons, accessibility } = useInviteErrorContent();
  return (
    <InviteLayout
      locale={locale}
      brandLabel={invite.brandLabel}
      skipLabel={accessibility.skip}
      greeting={<InviteGreeting.Error labels={invite} failure="renderError" onRetry={onRetry} />}
    >
      <InviteReceipt label={invite.receiptLabel}>
        <InviteStoreLinks locale={locale} content={storeButtons} code={null} />
      </InviteReceipt>
    </InviteLayout>
  );
}
