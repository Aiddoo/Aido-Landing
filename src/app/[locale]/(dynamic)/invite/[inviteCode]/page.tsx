import type { Metadata } from 'next';

import { fetchInvitePreview } from '@/features/invite/apis/fetch-invite-preview.server';
import { InvitePolicy } from '@/features/invite/domains/invite.model';
import { buildInviteMetadata } from '@/features/invite/pages/invite-metadata';
import { InvitePage } from '@/features/invite/pages/invite-page';
import { resolveLocale } from '@/i18n/resolve-locale';

type Props = PageProps<'/[locale]/invite/[inviteCode]'>;

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return buildInviteMetadata(resolveLocale((await params).locale));
}

export default async function Page({ params }: Props) {
  const { locale: localeParam, inviteCode } = await params;
  const locale = resolveLocale(localeParam);
  const code = InvitePolicy.parseCode(inviteCode);
  const invitation = code === null ? null : { code, preview: await fetchInvitePreview(code) };

  return <InvitePage locale={locale} invitation={invitation} />;
}
