import Link from 'next/link';
import type { ComponentProps } from 'react';

import type { Locale } from '@/i18n/config';
import { localizedPath, type PublicPath } from '@/lib/public-routes';
import { cn } from '@/lib/utils';

export type TextLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'locale'> & {
  locale: Locale;
  path: PublicPath;
};

/** 손으로 밑줄을 그은 사이트 안 링크 */
export function TextLink({ locale, path, className, ...props }: TextLinkProps) {
  return (
    <Link
      href={localizedPath(locale, path)}
      data-slot="text-link"
      className={cn(
        'sketch-underline inline-flex min-h-11 items-center pb-1 font-bold hover:text-brand-deep',
        className,
      )}
      {...props}
    />
  );
}
