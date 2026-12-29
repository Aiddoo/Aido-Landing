'use client';

import { Menu } from 'lucide-react';
import {
  type ComponentType,
  type Ref,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { Button } from '@/components/ui/button';
import { buttonVariants } from '@/components/ui/button-variants';
import { Box } from '@/components/ui/layout';
import { DOWNLOAD_ID } from '@/lib/public-routes';
import { cn } from '@/lib/utils';

import { MobileMenuLinks, type MobileMenuLinksProps } from './mobile-menu-links';
import type { MobileMenuSheetProps } from './mobile-menu-sheet';

export type MobileMenuProps = Omit<MobileMenuLinksProps, 'onNavigate'> &
  Pick<MobileMenuSheetProps, 'themeLabels'>;

export function MobileMenu(props: MobileMenuProps) {
  const [enhanced, setEnhanced] = useState(false);
  const restoreFocus = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (enhanced && restoreFocus.current) trigger.current?.focus({ preventScroll: true });
  }, [enhanced]);

  return (
    <Box data-slot="mobile-menu" className="relative lg:hidden">
      {enhanced ? (
        <Box data-slot="mobile-menu-enhanced">
          <LazyMenu {...props} ref={trigger} />
        </Box>
      ) : (
        <StaticMenu
          {...props}
          onReadyForSheet={(focused) => {
            restoreFocus.current = focused;
            setEnhanced(true);
          }}
        />
      )}
    </Box>
  );
}

function LazyMenu({
  themeLabels,
  ref,
  ...props
}: MobileMenuProps & { ref: Ref<HTMLButtonElement> }) {
  const triggerId = useId();
  const [open, setOpen] = useState(false);
  const [SheetMenu, loadFailed] = useSheetMenu(open);
  const navigated = useRef(false);

  if (loadFailed) return <StaticMenu {...props} open />;
  if (SheetMenu === null)
    return (
      <Button
        ref={ref}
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

interface StaticMenuProps extends MobileMenuLinksProps {
  open?: boolean;
  onReadyForSheet?: (focused: boolean) => void;
}

function StaticMenu({ open, onReadyForSheet, ...props }: StaticMenuProps) {
  const menu = useRef<HTMLDetailsElement>(null);

  useLayoutEffect(() => {
    const details = menu.current;
    if (!details) return;

    const checkNavigation = () => {
      const focused = details.matches(':focus-within');
      const reachedDownload = !focused && window.location.hash === `#${DOWNLOAD_ID}`;
      if (!details.open || reachedDownload) onReadyForSheet?.(focused);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !details.open) return;
      details.querySelector('summary')?.focus({ preventScroll: true });
      details.open = false;
    };

    checkNavigation();
    details.addEventListener('toggle', checkNavigation);
    details.addEventListener('keydown', closeOnEscape);
    return () => {
      details.removeEventListener('toggle', checkNavigation);
      details.removeEventListener('keydown', closeOnEscape);
    };
  }, [onReadyForSheet]);

  // 스크립트가 도착하기 전에 사용자가 열면 브라우저가 open 속성을 바꾼다.
  return (
    <details ref={menu} open={open} suppressHydrationWarning data-slot="mobile-menu-static">
      <summary
        aria-label={props.labels.open}
        className={cn(buttonVariants({ variant: 'outline', size: 'icon' }))}
      >
        <Menu aria-hidden="true" />
      </summary>
      <Box className="sketch-frame absolute top-14 right-0 max-h-[calc(100dvh-5rem)] w-[min(22rem,calc(100vw-1.5rem))] overflow-y-auto bg-popover p-5 shadow-popover">
        <MobileMenuLinks
          {...props}
          onNavigate={() => {
            if (menu.current) menu.current.open = false;
          }}
        />
      </Box>
    </details>
  );
}
