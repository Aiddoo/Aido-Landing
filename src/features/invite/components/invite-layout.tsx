import type { ReactNode } from 'react';

import { CONTENT_ID } from '@/components/navigation/skip-link';
import { CrayonPreload } from '@/components/sketch/crayon-preload';
import { ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';

import { InviteHeader, type InviteHeaderProps } from './invite-header';

export interface InviteLayoutProps extends InviteHeaderProps {
  locale: Locale;
  greeting: ReactNode;
  /** 넓은 화면의 오른쪽 열 */
  children: ReactNode;
}

/** 초대 화면과 오류 화면이 함께 쓰는 머리글과 두 열 */
export function InviteLayout({ greeting, children, ...header }: InviteLayoutProps) {
  return (
    <>
      <CrayonPreload />
      <InviteHeader {...header} />
      <ReadableContent
        id={CONTENT_ID}
        render={<main />}
        gutter="card"
        className="grid items-center gap-x-10 gap-y-7 pt-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
      >
        {greeting}
        <VStack gap={5} className="mx-auto w-full max-w-140">
          {children}
        </VStack>
      </ReadableContent>
    </>
  );
}
