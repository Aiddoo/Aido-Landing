'use client';

import { createContext, type ReactNode, use } from 'react';

import type { MessageCatalog } from '@/i18n/messages';

import type { InviteHeaderProps } from './invite-header';

export interface InviteErrorContent {
  header: InviteHeaderProps;
  receiptLabel: string;
  storeButtons: MessageCatalog['storeButtons'];
  message: MessageCatalog['invite']['errors']['renderError'];
  retryLabel: string;
}

const InviteErrorContentContext = createContext<InviteErrorContent | null>(null);

export interface InviteErrorContentProviderProps {
  value: InviteErrorContent;
  children: ReactNode;
}

/** props를 받지 못하는 error.tsx에 서버 레이아웃이 필요한 문구만 건넨다. */
export function InviteErrorContentProvider({ value, children }: InviteErrorContentProviderProps) {
  return <InviteErrorContentContext value={value}>{children}</InviteErrorContentContext>;
}

export function useInviteErrorContent() {
  const content = use(InviteErrorContentContext);
  if (content === null) throw new Error('InviteErrorContentProvider is missing');
  return content;
}
