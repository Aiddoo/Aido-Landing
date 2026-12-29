import { InviteErrorContentProvider } from '@/features/invite/components/invite-error-content-provider';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';

export default async function InviteCodeLayout({
  children,
  params,
}: LayoutProps<'/[locale]/invite/[inviteCode]'>) {
  const locale = resolveLocale((await params).locale);
  const { invite, storeButtons, accessibility } = getMessages(locale);
  const errorContent = {
    header: { locale, brandLabel: invite.brandLabel, skipLabel: accessibility.skip },
    receiptLabel: invite.receiptLabel,
    storeButtons,
    message: invite.errors.renderError,
    retryLabel: invite.retry,
  };
  return <InviteErrorContentProvider value={errorContent}>{children}</InviteErrorContentProvider>;
}
