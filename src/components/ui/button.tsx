'use client';

import { Button as ButtonPrimitive } from '@base-ui/react/button';

import { useHydrated } from '@/hooks/use-hydrated';
import { cn } from '@/lib/utils';

import { type ButtonVariantProps, buttonVariants } from './button-variants';

export type ButtonProps = ButtonPrimitive.Props & ButtonVariantProps;

export function Button({ className, variant, size, disabled, ...props }: ButtonProps) {
  // 이벤트가 연결되기 전의 클릭을 막되, 비활성 모양으로 깜빡이지 않게 한다.
  const hydrated = useHydrated();
  return (
    <ButtonPrimitive
      data-slot="button"
      data-hydrating={hydrated ? undefined : ''}
      disabled={!hydrated || disabled}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
