import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { InviteQueryProvider } from '@/features/invite/components/invite-query-provider';
import { InvitePolicy } from '@/features/invite/domains/invite.model';
import { buildInviteMetadata } from '@/features/invite/pages/invite-metadata';
import { InvitePage } from '@/features/invite/pages/invite-page';
import { getQueryClient } from '@/features/invite/queries/get-query-client';
import { getInvitePreviewQueryOptions } from '@/features/invite/queries/invite-queries';
import { resolveLocale } from '@/i18n/resolve-locale';

type Props = PageProps<'/[locale]/invite/[inviteCode]'>;

// 초대한 친구는 코드마다 다르고 언제든 바뀔 수 있어 요청마다 그리고 캐시하지 않는다.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return buildInviteMetadata(resolveLocale((await params).locale));
}

export default async function Page({ params }: Props) {
  const { locale: localeParam, inviteCode } = await params;
  const locale = resolveLocale(localeParam);
  const code = InvitePolicy.parseCode(inviteCode);
  if (code === null) return <InvitePage locale={locale} code={null} />;

  const queryClient = getQueryClient();
  // 기다리지 않는다. 화면 틀을 먼저 보내고, 조회가 끝나면 같은 응답 안에서 이어 채운다.
  void queryClient.prefetchQuery(getInvitePreviewQueryOptions(code));
  return (
    <InviteQueryProvider>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <InvitePage locale={locale} code={code} />
      </HydrationBoundary>
    </InviteQueryProvider>
  );
}
