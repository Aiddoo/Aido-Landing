'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef } from 'react';

import { SketchCard, type SketchCardProps } from '@/components/sketch/sketch-card';
import { Button } from '@/components/ui/button';
import { HStack, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import { cn } from '@/lib/utils';

import type { ConsentChoice } from '../domains/consent.model';

export type AnalyticsConsentCardProps = Omit<
  SketchCardProps,
  'children' | 'tone' | 'render' | 'ref' | 'onKeyDown'
> & {
  locale: Locale;
  labels: MessageCatalog['analyticsConsent'];
  privacyOptOut: boolean;
  storageError: boolean;
  onChoose: (choice: ConsentChoice) => void;
  /** 설정으로 직접 연 카드에만 준다. 첫 방문 카드는 고르기 전까지 닫지 않는다. */
  onClose: (() => void) | undefined;
};

export function AnalyticsConsentCard({
  locale,
  labels,
  privacyOptOut,
  storageError,
  onChoose,
  onClose,
  className,
  ...props
}: AnalyticsConsentCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const card = useRef<HTMLDivElement>(null);
  const isClosable = onClose !== undefined;

  useEffect(() => {
    if (isClosable) card.current?.focus();
  }, [isClosable]);

  return (
    <SketchCard
      ref={card}
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose?.();
      }}
      className={cn('bg-popover p-4 shadow-popover', className)}
      {...props}
    >
      <VStack gap={2}>
        <h2 id={titleId} className="font-sans text-label font-bold">
          {labels.title}
        </h2>
        <p id={descriptionId} className="pr-8 text-micro text-muted-foreground">
          {labels.description}{' '}
          <Link
            href={localizedPath(locale, '/privacy')}
            prefetch={false}
            className="font-semibold text-brand-deep underline underline-offset-2"
          >
            {labels.privacy}
          </Link>
        </p>
        <p role="status" className="text-micro text-muted-foreground empty:hidden">
          {storageError && labels.storageError}
          {!storageError && privacyOptOut && labels.privacySignal}
        </p>
        <HStack gap={2}>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onChoose('rejected')}
          >
            {labels.reject}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            disabled={privacyOptOut}
            onClick={() => onChoose('accepted')}
          >
            {labels.accept}
          </Button>
        </HStack>
      </VStack>
      {isClosable && (
        <Button
          variant="ghost"
          size="icon"
          aria-label={labels.close}
          onClick={onClose}
          className="absolute top-1.5 right-1.5 z-3"
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </SketchCard>
  );
}
