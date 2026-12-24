'use client';

import { useId } from 'react';

import { Button } from '@/components/ui/button';
import { VStack } from '@/components/ui/layout';
import { Textarea } from '@/components/ui/textarea';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import type { MessageCatalog } from '@/i18n/messages';

export interface CopyUpdateSummaryProps {
  text: string;
  labels: Pick<
    MessageCatalog['patchNotes'],
    'copySummary' | 'summaryCopied' | 'copySummaryFallback' | 'updateSummary'
  >;
}

/** 요약 문안을 복사한다. 브라우저가 막으면 직접 고를 수 있게 글상자를 연다. */
export function CopyUpdateSummary({ text, labels }: CopyUpdateSummaryProps) {
  const [status, copy] = useCopyToClipboard();
  const fallbackId = useId();
  return (
    <>
      <Button
        variant="link"
        size="inline"
        data-slot="copy-update-summary"
        className="text-muted-foreground"
        onClick={() => copy(text)}
      >
        {labels.copySummary}
      </Button>
      <p role="status" className="text-caption text-muted-foreground empty:hidden">
        {status === 'copied' && labels.summaryCopied}
        {status === 'manual' && labels.copySummaryFallback}
      </p>
      {status === 'manual' && (
        <VStack className="basis-full">
          <label htmlFor={fallbackId} className="sr-only">
            {labels.updateSummary}
          </label>
          <Textarea
            id={fallbackId}
            ref={(element) => {
              element?.focus();
              element?.select();
            }}
            value={text}
            readOnly
            rows={8}
          />
        </VStack>
      )}
    </>
  );
}
