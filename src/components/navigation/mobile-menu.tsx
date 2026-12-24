'use client';

import { Menu } from 'lucide-react';
import { type ComponentType, useEffect, useId, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { buttonVariants } from '@/components/ui/button-variants';
import { Box } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

import { MobileMenuLinks, type MobileMenuLinksProps } from './mobile-menu-links';
import type { MobileMenuSheetProps } from './mobile-menu-sheet';

export type MobileMenuProps = Omit<MobileMenuLinksProps, 'onNavigate'> &
  Pick<MobileMenuSheetProps, 'themeLabels'>;

/** 시트 코드는 처음 열 때 불러온다. 불러오지 못하면 기본 details 메뉴로 대신한다. */
export function MobileMenu(props: MobileMenuProps) {
  return (
    <Box data-slot="mobile-menu" className="relative lg:hidden">
      <Box data-slot="mobile-menu-enhanced">
        <LazyMenu {...props} />
      </Box>
      <noscript>
        <style>{'[data-slot=mobile-menu-enhanced]{display:none}'}</style>
        <StaticMenu {...props} />
      </noscript>
    </Box>
  );
}

function LazyMenu({ themeLabels, ...props }: MobileMenuProps) {
  const triggerId = useId();
  const [open, setOpen] = useState(false);
  const [SheetMenu, loadFailed] = useSheetMenu(open);
  const navigated = useRef(false);

  if (loadFailed) return <StaticMenu {...props} open />;
  if (SheetMenu === null)
    return (
      <Button
        id={triggerId}
        variant="outline"
        size="icon"
        aria-label={props.labels.open}
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-busy={open}
        onClick={() => setOpen(true)}
      >
        <Menu aria-hidden="true" />
      </Button>
    );
  return (
    <SheetMenu
      {...props}
      themeLabels={themeLabels}
      triggerId={triggerId}
      open={open}
      onOpenChange={(next) => {
        if (next) navigated.current = false;
        setOpen(next);
      }}
      onNavigate={() => {
        navigated.current = true;
        setOpen(false);
      }}
      returnFocusToTrigger={() => !navigated.current}
    />
  );
}

function useSheetMenu(requested: boolean) {
  const [SheetMenu, setSheetMenu] = useState<ComponentType<MobileMenuSheetProps> | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!requested || SheetMenu !== null) return;
    let disposed = false;
    import('./mobile-menu-sheet').then(
      ({ MobileMenuSheet }) => {
        if (!disposed) setSheetMenu(() => MobileMenuSheet);
      },
      () => {
        if (!disposed) setFailed(true);
      },
    );
    return () => {
      disposed = true;
    };
  }, [requested, SheetMenu]);
  return [SheetMenu, failed] as const;
}

function StaticMenu({ open = false, ...props }: MobileMenuLinksProps & { open?: boolean }) {
  return (
    <details open={open} data-slot="mobile-menu-static">
      <summary
        aria-label={props.labels.open}
        className={cn(buttonVariants({ variant: 'outline', size: 'icon' }))}
      >
        <Menu aria-hidden="true" />
      </summary>
      <Box className="sketch-frame absolute top-14 right-0 max-h-[calc(100dvh-5rem)] w-[min(22rem,calc(100vw-1.5rem))] overflow-y-auto bg-popover p-5 shadow-popover">
        <MobileMenuLinks {...props} />
      </Box>
    </details>
  );
}
