'use client';

import { type ComponentType, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';

import { ThemeIcon } from './theme-icon';
import type { ThemeMenuProps } from './theme-menu';

export type ThemeToggleProps = Pick<ThemeMenuProps, 'labels' | 'className'>;

/** 메뉴 코드는 처음 열 때 불러와 첫 화면 JavaScript를 늘리지 않는다. */
export function ThemeToggle({ labels, className }: ThemeToggleProps) {
  const [open, setOpen] = useState(false);
  const [Menu, setMenu] = useState<ComponentType<ThemeMenuProps> | null>(null);
  useEffect(() => {
    if (!open || Menu) return;
    let disposed = false;
    void import('./theme-menu').then(({ ThemeMenu }) => {
      if (!disposed) setMenu(() => ThemeMenu);
    });
    return () => {
      disposed = true;
    };
  }, [open, Menu]);
  if (Menu)
    return <Menu open={open} onOpenChange={setOpen} labels={labels} className={className} />;
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={labels.toggle}
      aria-haspopup="menu"
      aria-expanded="false"
      aria-busy={open}
      data-slot="theme-toggle"
      className={className}
      onClick={() => setOpen(true)}
    >
      <ThemeIcon />
    </Button>
  );
}
