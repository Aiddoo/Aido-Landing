'use client';

import { useSuspenseQuery } from '@tanstack/react-query';

import { StoreButtons } from '@/components/marketing/store-buttons';
import type { MessageCatalog } from '@/i18n/messages';

import { APP_STORE_INVITE_URL, type InviteCode, InvitePolicy } from '../domains/invite.model';
import { getInvitePreviewQueryOptions, inviteQueryKeys } from '../queries/invite-queries';
import { InviteQueryBoundary } from './invite-query-boundary';

export interface InviteStoreLinksProps {
  content: MessageCatalog['storeButtons'];
  code: InviteCode | null;
}

/**
 * 두 스토어의 초대 전용 페이지로 보낸다. Google Play 링크는 Install Referrer로 초대 코드를 실어
 * 앱이 가입 화면을 채우고, 쓸 수 없는 코드는 싣지 않는다.
 */
export function InviteStoreLinks({ content, code }: InviteStoreLinksProps) {
  if (code === null) return <InviteStoreButtons content={content} code={null} />;
  return (
    <InviteQueryBoundary
      queryKey={inviteQueryKeys.preview(code)}
      pendingFallback={<InviteStoreButtons content={content} code={code} />}
      rejectedFallback={() => <InviteStoreButtons content={content} code={null} />}
    >
      <InviteStoreLinks.Contents content={content} code={code} />
    </InviteQueryBoundary>
  );
}

InviteStoreLinks.Contents = function Contents({
  content,
  code,
}: {
  content: InviteStoreLinksProps['content'];
  code: InviteCode;
}) {
  const { data: preview } = useSuspenseQuery(getInvitePreviewQueryOptions(code));
  return <InviteStoreButtons content={content} code={InvitePolicy.shareableCode(preview, code)} />;
};

function InviteStoreButtons({ content, code }: InviteStoreLinksProps) {
  return (
    <StoreButtons
      content={content}
      placement="invite"
      justify="center"
      appStoreUrl={APP_STORE_INVITE_URL}
      playStoreUrl={InvitePolicy.playStoreUrl(code)}
    />
  );
}
