'use client';

import { Menu, X } from 'lucide-react';

import { BrandLogo } from '@/components/marketing/brand-logo';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { Button } from '@/components/ui/button';
import { HStack, VStack } from '@/components/ui/layout';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  type SheetProps,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { MessageCatalog } from '@/i18n/messages';

import { MobileMenuLinks, type MobileMenuLinksProps } from './mobile-menu-links';

export interface MobileMenuSheetProps
  extends MobileMenuLinksProps, Pick<SheetProps, 'open' | 'onOpenChange' | 'triggerId'> {
  themeLabels: MessageCatalog['theme'];
  returnFocusToTrigger: () => boolean;
}

export function MobileMenuSheet({
  open,
  onOpenChange,
  triggerId,
  themeLabels,
  returnFocusToTrigger,
  ...props
}: MobileMenuSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange} triggerId={triggerId}>
      <SheetTrigger
        id={triggerId ?? undefined}
        render={<Button variant="outline" size="icon" />}
        aria-label={props.labels.open}
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent finalFocus={returnFocusToTrigger} className="gap-4 px-5 pt-2.5 pb-8">
        <HStack align="center" justify="between">
          <BrandLogo locale={props.locale} />
          <SheetClose
            render={<Button variant="outline" size="icon" />}
            aria-label={props.labels.close}
          >
            <X aria-hidden="true" />
          </SheetClose>
        </HStack>
        <SheetTitle className="sr-only">{props.labels.menuTitle}</SheetTitle>
        <SheetDescription className="sr-only">{props.labels.label}</SheetDescription>
        <VStack gap={6}>
          <MobileMenuLinks {...props} />
          <HStack align="center" justify="between">
            <p className="text-micro font-semibold text-muted-foreground">{themeLabels.label}</p>
            <ThemeToggle labels={themeLabels} />
          </HStack>
        </VStack>
      </SheetContent>
    </Sheet>
  );
}
