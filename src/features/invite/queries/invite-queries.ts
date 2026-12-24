import { queryOptions } from '@tanstack/react-query';

import { fetchInvitePreview } from '../apis/fetch-invite-preview';
import type { InviteCode } from '../domains/invite.model';

export const inviteQueryKeys = {
  all: ['invite'] as const,
  preview: (code: InviteCode) => [...inviteQueryKeys.all, 'preview', code] as const,
};

export function getInvitePreviewQueryOptions(code: InviteCode) {
  return queryOptions({
    queryKey: inviteQueryKeys.preview(code),
    queryFn: () => fetchInvitePreview(code),
  });
}
