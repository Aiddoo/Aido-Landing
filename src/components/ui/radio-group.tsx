'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';

import { cn } from '@/lib/utils';

export type RadioGroupProps<Value> = RadioGroupPrimitive.Props<Value>;

/** 여러 선택지 중 하나. 화살표 키로 옮겨 다닌다. */
export function RadioGroup<Value>(props: RadioGroupProps<Value>) {
  return <RadioGroupPrimitive data-slot="radio-group" {...props} />;
}

/** 모양은 쓰는 쪽이 정한다. 고른 항목은 `data-checked`로 꾸민다. */
export function RadioGroupItem<Value>({ className, ...props }: RadioPrimitive.Root.Props<Value>) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn('cursor-pointer select-none', className)}
      {...props}
    />
  );
}
