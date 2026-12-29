import { StoreButtons } from '@/components/marketing/store-buttons';
import type { Locale } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';

import { type InviteCode, InvitePolicy } from '../domains/invite.model';

export interface InviteStoreLinksProps {
  locale: Locale;
  content: MessageCatalog['storeButtons'];
  code: InviteCode | null;
}

export function InviteStoreLinks({ locale, content, code }: InviteStoreLinksProps) {
  return (
    <StoreButtons
      content={content}
      placement="invite"
      justify="center"
      links={InvitePolicy.storeLinks(code, locale)}
    />
  );
}
