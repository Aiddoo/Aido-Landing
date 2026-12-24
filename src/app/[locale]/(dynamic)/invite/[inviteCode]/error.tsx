'use client';

import { InviteErrorPage } from '@/features/invite/pages/invite-error-page';

export default function InviteCodeError({ retry }: { retry: () => void }) {
  return <InviteErrorPage onRetry={retry} />;
}
