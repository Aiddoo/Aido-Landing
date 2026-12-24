'use client';

import { useSuspenseQuery } from '@tanstack/react-query';
import { match } from 'ts-pattern';

import { Button } from '@/components/ui/button';
import { HStack, VStack } from '@/components/ui/layout';
import { track } from '@/features/analytics/apis/analytics-tracker';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import type { MessageCatalog } from '@/i18n/messages';

import { type InviteCode, InvitePolicy } from '../domains/invite.model';
import { getInvitePreviewQueryOptions, inviteQueryKeys } from '../queries/invite-queries';
import { InviteQueryBoundary } from './invite-query-boundary';

const EMPTY_CODE = '······';

export interface InviteCodeCopyProps {
  labels: MessageCatalog['invite'];
  code: InviteCode | null;
}

/** 초대 코드와 복사 버튼. 없거나 바뀐 링크의 코드는 숨기고 복사를 막는다. */
export function InviteCodeCopy({ labels, code }: InviteCodeCopyProps) {
  if (code === null) return <CodeField labels={labels} code={null} />;
  return (
    <InviteQueryBoundary
      queryKey={inviteQueryKeys.preview(code)}
      // 미리보기를 기다리는 동안에도 주소의 코드를 바로 복사할 수 있다.
      pendingFallback={<CodeField labels={labels} code={code} />}
      rejectedFallback={() => <CodeField labels={labels} code={null} />}
    >
      <InviteCodeCopy.Contents labels={labels} code={code} />
    </InviteQueryBoundary>
  );
}

InviteCodeCopy.Contents = function Contents({
  labels,
  code,
}: {
  labels: InviteCodeCopyProps['labels'];
  code: InviteCode;
}) {
  const { data: preview } = useSuspenseQuery(getInvitePreviewQueryOptions(code));
  return <CodeField labels={labels} code={InvitePolicy.shareableCode(preview, code)} />;
};

function CodeField({ labels, code }: InviteCodeCopyProps) {
  const [status, copy] = useCopyToClipboard();
  const hint = match(status)
    .with('idle', () => labels.codeHint)
    .with('copied', () => labels.codeCopiedStatus)
    .with('manual', () => labels.codeManualStatus)
    .exhaustive();

  async function copyCode() {
    if (code === null) return;
    const isCopied = await copy(code);
    track({ name: 'invite_code_copy', copy_result: isCopied ? 'copied' : 'manual' });
  }

  return (
    <VStack gap={1}>
      <p className="text-label font-bold">{labels.codeLabel}</p>
      <HStack align="center" justify="between" gap={3}>
        <span
          data-slot="invite-code"
          data-empty={code === null || undefined}
          className="font-display text-[clamp(2.125rem,3.6vw,2.875rem)] leading-tight font-bold tracking-[0.08em] whitespace-nowrap select-all data-empty:text-muted-foreground data-empty:select-none"
        >
          {code ?? EMPTY_CODE}
        </span>
        <Button
          variant="accent"
          onClick={copyCode}
          disabled={code === null}
          aria-label={labels.codeCopyAria}
        >
          {status === 'copied' ? labels.codeCopied : labels.codeCopy}
        </Button>
      </HStack>
      <p role="status" className="min-h-[2lh] text-caption text-muted-foreground">
        {hint}
      </p>
    </VStack>
  );
}
