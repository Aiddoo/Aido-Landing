import { noop } from 'es-toolkit';
import Link from 'next/link';
import { type ComponentProps, useId } from 'react';

import { buttonVariants } from '@/components/ui/button-variants';
import { Grid, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import type { MessageCatalog } from '@/i18n/messages';
import { DOWNLOAD_ID, localizedPath, type PublicPath } from '@/lib/public-routes';

type LocalizedPath = ReturnType<typeof localizedPath>;

export interface MobileMenuGuideLink {
  slug: string;
  href: LocalizedPath;
  label: string;
}

export interface MobileMenuLinksProps {
  locale: Locale;
  labels: MessageCatalog['nav'];
  guides: readonly MobileMenuGuideLink[];
  path: PublicPath;
  onNavigate?: () => void;
}

export function MobileMenuLinks({
  locale,
  labels,
  guides,
  path,
  onNavigate = noop,
}: MobileMenuLinksProps) {
  const guidesId = useId();
  const linkTo = (href: LocalizedPath) => ({
    href,
    'aria-current': href === localizedPath(locale, path) ? ('page' as const) : undefined,
    onClick: onNavigate,
  });
  return (
    <VStack render={<nav aria-label={labels.label} />} gap={6}>
      <ul>
        <li className="sketch-rule">
          <PageLink {...linkTo(localizedPath(locale, '/features'))}>{labels.features}</PageLink>
        </li>
        <li className="sketch-rule">
          <PageLink {...linkTo(localizedPath(locale, '/features/friend-invite'))}>
            {labels.invite}
          </PageLink>
        </li>
        <li className="sketch-rule">
          <PageLink {...linkTo(localizedPath(locale, '/compare'))}>{labels.compare}</PageLink>
        </li>
        <li className="sketch-rule">
          <PageLink {...linkTo(localizedPath(locale, '/patch-notes'))}>
            {labels.patchNotes}
          </PageLink>
        </li>
      </ul>
      <VStack gap={1}>
        <p id={guidesId} className="text-micro font-semibold text-muted-foreground">
          {labels.guidesTitle}
        </p>
        <Grid render={<ul aria-labelledby={guidesId} />} className="grid-cols-2 gap-x-4">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                {...linkTo(guide.href)}
                className="flex min-h-11 items-center text-label font-semibold underline-offset-4 hover:underline aria-[current=page]:text-brand-deep"
              >
                {guide.label}
              </Link>
            </li>
          ))}
        </Grid>
      </VStack>
      <a href={`#${DOWNLOAD_ID}`} onClick={onNavigate} className={buttonVariants()}>
        {labels.download}
      </a>
    </VStack>
  );
}

type PageLinkProps = Pick<ComponentProps<'a'>, 'aria-current' | 'children'> & {
  href: LocalizedPath;
  onClick: () => void;
};

function PageLink(props: PageLinkProps) {
  return (
    <Link
      className="flex min-h-14 items-center font-display text-[1.4375rem] leading-tight font-bold hover:text-brand-deep aria-[current=page]:text-brand-deep"
      {...props}
    />
  );
}
