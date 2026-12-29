import Link from 'next/link';

import { BrandLogo } from '@/components/marketing/brand-logo';
import { LanguageSwitcher } from '@/components/navigation/language-switcher';
import { MobileMenu } from '@/components/navigation/mobile-menu';
import { SkipLink } from '@/components/navigation/skip-link';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { buttonVariants } from '@/components/ui/button-variants';
import { HStack, ReadableContent } from '@/components/ui/layout';
import { featureGuides } from '@/features/feature-guides/data/feature-guides';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { DOWNLOAD_ID, localizedPath, type PublicPath } from '@/lib/public-routes';
import { cn } from '@/lib/utils';

export interface SiteHeaderProps {
  locale: Locale;
  path: PublicPath;
}

export function SiteHeader({ locale, path }: SiteHeaderProps) {
  const {
    accessibility,
    featureGuides: guideMessages,
    languageSwitcher,
    nav,
    theme,
  } = getMessages(locale);
  const guides = featureGuides.map((guide) => ({
    slug: guide.slug,
    href: localizedPath(locale, guide.path),
    label: guideMessages.guides[guide.slug].label,
  }));
  return (
    <>
      <SkipLink>{accessibility.skip}</SkipLink>
      <header
        data-slot="site-header"
        className="sketch-rule relative top-0 z-40 bg-card has-[[data-slot=mobile-menu-enhanced]]:sticky lg:sticky"
      >
        <ReadableContent
          render={<HStack align="center" justify="between" gap={3} />}
          gutter="card"
          className="h-16 lg:grid lg:h-18 lg:grid-cols-[1fr_auto_1fr]"
        >
          <Link
            href={localizedPath(locale, '')}
            prefetch={false}
            data-slot="site-brand"
            className="justify-self-start"
          >
            <BrandLogo locale={locale} />
          </Link>
          <HStack render={<nav aria-label={nav.label} />} className="hidden lg:flex">
            <NavLink locale={locale} path={path} target="/features">
              {nav.features}
            </NavLink>
            <NavLink locale={locale} path={path} target="/features/friend-invite">
              {nav.invite}
            </NavLink>
            <NavLink locale={locale} path={path} target="/compare">
              {nav.compare}
            </NavLink>
            <NavLink locale={locale} path={path} target="/patch-notes">
              {nav.patchNotes}
            </NavLink>
          </HStack>
          <HStack
            align="center"
            data-slot="site-header-actions"
            className="shrink-0 gap-1 justify-self-end sm:gap-2"
          >
            <LanguageSwitcher locale={locale} labels={languageSwitcher} path={path} />
            <ThemeToggle labels={theme} className="hidden lg:inline-flex" />
            <a
              href={`#${DOWNLOAD_ID}`}
              className={cn(buttonVariants({ size: 'sm' }), 'hidden sm:inline-flex')}
            >
              {nav.download}
            </a>
            <MobileMenu
              locale={locale}
              labels={nav}
              guides={guides}
              path={path}
              themeLabels={theme}
            />
          </HStack>
        </ReadableContent>
      </header>
    </>
  );
}

interface NavLinkProps extends SiteHeaderProps {
  target: PublicPath;
  children: string;
}

function NavLink({ locale, path, target, children }: NavLinkProps) {
  return (
    <Link
      href={localizedPath(locale, target)}
      aria-current={path === target ? 'page' : undefined}
      className="relative inline-flex min-h-12 items-center px-4 text-label font-semibold whitespace-nowrap text-muted-foreground after:absolute after:inset-x-3 after:bottom-0 after:hidden after:h-2.5 after:sketch-squiggle hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:after:block"
    >
      {children}
    </Link>
  );
}
