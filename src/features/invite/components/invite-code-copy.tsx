'use client';

import { match } from 'ts-pattern';

import { Button } from '@/components/ui/button';
import { HStack, VStack } from '@/components/ui/layout';
import { track } from '@/features/analytics/apis/analytics-tracker';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import type { MessageCatalog } from '@/i18n/messages';

import type { InviteCode } from '../domains/invite.model';

const EMPTY_CODE = '······';

export interface InviteCodeCopyProps {
  labels: MessageCatalog['invite'];
  code: InviteCode | null;
}

export function InviteCodeCopy({ labels, code }: InviteCodeCopyProps) {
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
