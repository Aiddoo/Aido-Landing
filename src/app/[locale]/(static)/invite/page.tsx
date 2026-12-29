import type { Metadata } from 'next';

import { buildInviteMetadata } from '@/features/invite/pages/invite-metadata';
import { InvitePage } from '@/features/invite/pages/invite-page';
import { resolveLocale } from '@/i18n/resolve-locale';

type Props = PageProps<'/[locale]/invite'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return buildInviteMetadata(resolveLocale((await params).locale));
}

/** 코드가 없거나 형식이 틀린 초대 링크. proxy가 잘못된 `/i/{코드}`를 이곳으로 보낸다. */
export default async function Page({ params }: Props) {
  return <InvitePage locale={resolveLocale((await params).locale)} invitation={null} />;
}
