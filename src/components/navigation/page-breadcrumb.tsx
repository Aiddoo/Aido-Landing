import Link from 'next/link';

import { StructuredData } from '@/components/seo/structured-data';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath, type PublicPath } from '@/lib/public-routes';
import { SITE_URL } from '@/lib/seo';

export interface PageBreadcrumbItem {
  label: string;
  path: PublicPath;
}

export interface PageBreadcrumbProps {
  locale: Locale;
  /** 홈과 현재 페이지 사이의 상위 페이지 */
  parents?: readonly PageBreadcrumbItem[] | undefined;
  current: PageBreadcrumbItem;
}

/** 화면의 현재 위치와 같은 내용의 BreadcrumbList를 함께 낸다. */
export function PageBreadcrumb({ locale, parents = [], current }: PageBreadcrumbProps) {
  const { accessibility } = getMessages(locale);
  const ancestors: PageBreadcrumbItem[] = [{ label: accessibility.home, path: '' }, ...parents];
  return (
    <>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [...ancestors, current].map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            item: `${SITE_URL}${localizedPath(locale, item.path)}`,
          })),
        }}
      />
      <Breadcrumb aria-label={accessibility.breadcrumb}>
        <BreadcrumbList>
          {ancestors.map((item) => (
            <BreadcrumbItem key={item.path}>
              <Link href={localizedPath(locale, item.path)} prefetch={false}>
                {item.label}
              </Link>
            </BreadcrumbItem>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{current.label}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </>
  );
}
