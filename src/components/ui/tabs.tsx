'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';

import { cn } from '@/lib/utils';

export function Tabs(props: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

export function TabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn('flex flex-wrap gap-2.5', className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        'inline-flex min-h-11 items-center sketch-button bg-card px-3.5 text-label font-semibold text-card-foreground select-none hover:bg-accent hover:text-accent-foreground data-active:bg-primary data-active:text-primary-foreground',
        className,
      )}
      {...props}
    />
  );
}

/** 고르지 않은 내용도 처음 HTML에 넣어 검색 엔진이 읽게 한다. */
export function TabsContent(props: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" keepMounted {...props} />;
}
