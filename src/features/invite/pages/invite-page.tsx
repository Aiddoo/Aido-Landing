import Link from 'next/link';

import { SiteFooter } from '@/components/layout/site-footer';
import { HStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';

import { InviteCodeCopy } from '../components/invite-code-copy';
import { InviteGreeting } from '../components/invite-greeting';
import { InviteLayout } from '../components/invite-layout';
import { InviteReceipt } from '../components/invite-receipt';
import { InviteStoreLinks } from '../components/invite-store-links';
import type { InviteCode } from '../domains/invite.model';

export interface InvitePageProps {
  locale: Locale;
  /** 라우트가 검증한 코드. null이면 형식이 틀린 링크다. */
  code: InviteCode | null;
}

export function InvitePage({ locale, code }: InvitePageProps) {
  const { invite, storeButtons, accessibility } = getMessages(locale);
  return (
    <>
      <InviteLayout
        locale={locale}
        brandLabel={invite.brandLabel}
        skipLabel={accessibility.skip}
        greeting={<InviteGreeting labels={invite} code={code} />}
      >
        <InviteReceipt label={invite.receiptLabel}>
          <HStack align="baseline" justify="between" wrap="wrap" className="gap-x-4 gap-y-1">
            {invite.rewardLabel}
            <strong className="font-display text-[2.125rem] leading-tight">
              {invite.rewardValue}
            </strong>
          </HStack>
          <p className="mt-3 text-caption text-muted-foreground">
            {invite.rewardTermsNote}{' '}
            <Link
              href={localizedPath(locale, '/terms')}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              {invite.rewardTermsLink}
            </Link>
          </p>
          <InviteReceipt.Divider />
          <InviteCodeCopy labels={invite} code={code} />
          <InviteReceipt.Divider />
          <InviteStoreLinks locale={locale} content={storeButtons} code={code} />
        </InviteReceipt>
        <p className="px-2 text-caption text-muted-foreground">{invite.outdatedNote}</p>
      </InviteLayout>
      <SiteFooter locale={locale} />
    </>
  );
}
