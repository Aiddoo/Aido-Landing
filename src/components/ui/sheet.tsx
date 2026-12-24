'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';

import { cn } from '@/lib/utils';

export type SheetProps = DialogPrimitive.Root.Props;

export function Sheet(props: SheetProps) {
  return <DialogPrimitive.Root {...props} />;
}

export function SheetTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

export function SheetClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />;
}

/** 오른쪽에서 밀려 나오는 전체 높이 패널 */
export function SheetContent({ className, ...props }: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-night/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <DialogPrimitive.Popup
        data-slot="sheet-content"
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex h-full w-[min(24rem,90vw)] flex-col overflow-y-auto bg-popover text-popover-foreground shadow-popover transition duration-200 ease-out data-ending-style:translate-x-10 data-ending-style:opacity-0 data-starting-style:translate-x-10 data-starting-style:opacity-0',
          className,
        )}
        {...props}
      />
    </DialogPrimitive.Portal>
  );
}

export function SheetTitle(props: DialogPrimitive.Title.Props) {
  return <DialogPrimitive.Title {...props} />;
}

export function SheetDescription(props: DialogPrimitive.Description.Props) {
  return <DialogPrimitive.Description {...props} />;
}
