'use client';

import { useSuspenseQuery } from '@tanstack/react-query';

import { StoreButtons } from '@/components/marketing/store-buttons';
import type { Locale } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';

import { type InviteCode, InvitePolicy } from '../domains/invite.model';
import { getInvitePreviewQueryOptions, inviteQueryKeys } from '../queries/invite-queries';
import { InviteQueryBoundary } from './invite-query-boundary';

export interface InviteStoreLinksProps {
  locale: Locale;
  content: MessageCatalog['storeButtons'];
  code: InviteCode | null;
}

/**
 * 두 스토어의 초대 전용 페이지로 보낸다. Google Play 링크는 Install Referrer로 초대 코드를 실어
 * 앱이 가입 화면을 채우고, 쓸 수 없는 코드는 싣지 않는다.
 */
export function InviteStoreLinks({ code, ...props }: InviteStoreLinksProps) {
  if (code === null) {
    return <InviteStoreButtons {...props} code={null} />;
  }

  return (
    <InviteQueryBoundary
      queryKey={inviteQueryKeys.preview(code)}
      pendingFallback={<InviteStoreButtons {...props} code={code} />}
      rejectedFallback={() => <InviteStoreButtons {...props} code={null} />}
    >
      <InviteStoreLinks.Contents {...props} code={code} />
    </InviteQueryBoundary>
  );
}

InviteStoreLinks.Contents = function Contents({
  code,
  ...props
}: InviteStoreLinksProps & { code: InviteCode }) {
  const { data: preview } = useSuspenseQuery(getInvitePreviewQueryOptions(code));

  return <InviteStoreButtons {...props} code={InvitePolicy.shareableCode(preview, code)} />;
};

function InviteStoreButtons({ locale, content, code }: InviteStoreLinksProps) {
  return (
    <StoreButtons
      content={content}
      placement="invite"
      justify="center"
      links={InvitePolicy.storeLinks(locale, code)}
    />
  );
}
