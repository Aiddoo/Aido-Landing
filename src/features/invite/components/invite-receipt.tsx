import type { ReactNode } from 'react';

import { Doodle } from '@/components/sketch/doodle';
import { SketchCard } from '@/components/sketch/sketch-card';
import { HStack } from '@/components/ui/layout';

export interface InviteReceiptProps {
  label: string;
  children: ReactNode;
}

/** 받을 혜택과 코드를 적은 영수증. 줄 사이는 InviteReceipt.Divider로 나눈다. */
export function InviteReceipt({ label, children }: InviteReceiptProps) {
  return (
    <SketchCard
      render={<section aria-label={label} />}
      className="px-[clamp(1.375rem,2.6vw,2.375rem)] py-[clamp(1.75rem,3.2vw,2.875rem)]"
    >
      <HStack align="center" justify="between" className="font-display text-display-sm font-bold">
        {label}
        <Doodle name="paw" className="size-7 text-brand" />
      </HStack>
      <InviteReceipt.Divider />
      {children}
    </SketchCard>
  );
}

InviteReceipt.Divider = function Divider() {
  return <hr className="my-5 border-0 border-t-3 border-dashed border-border" />;
};
