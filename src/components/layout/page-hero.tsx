import type { ReactNode } from 'react';

import { PageBreadcrumb, type PageBreadcrumbItem } from '@/components/navigation/page-breadcrumb';
import { NotebookSpread, type NotebookSpreadProps } from '@/components/sketch/notebook-spread';
import { ReadableContent, VStack } from '@/components/ui/layout';
import type { Locale } from '@/i18n/config';
import type { PublicPath } from '@/lib/public-routes';

export type PageHeroProps = Pick<NotebookSpreadProps, 'scene' | 'sceneTone'> & {
  locale: Locale;
  path: PublicPath;
  title: string;
  description: string;
  /** 홈과 현재 페이지 사이의 상위 페이지 */
  parents?: readonly PageBreadcrumbItem[];
  /** 현재 위치에 보이는 짧은 이름. 없으면 제목을 쓴다. */
  currentLabel?: string;
  /** 설명 아래의 날짜·링크 */
  children?: ReactNode;
};

/** 하위 페이지의 머리. 현재 위치, 하나뿐인 h1, 요약을 그림과 함께 보여 준다. */
export function PageHero({
  locale,
  path,
  title,
  description,
  parents,
  currentLabel = title,
  scene,
  sceneTone,
  children,
}: PageHeroProps) {
  return (
    <ReadableContent gutter="card">
      <NotebookSpread scene={scene} sceneTone={sceneTone}>
        <VStack align="start" gap={4}>
          <PageBreadcrumb
            locale={locale}
            parents={parents}
            current={{ label: currentLabel, path }}
          />
          <VStack align="start" gap={3}>
            <h1 className="text-display-lg">{title}</h1>
            <span aria-hidden="true" className="h-5 w-[min(13rem,60%)] sketch-squiggle" />
          </VStack>
          <p className="max-w-2xl text-body-lg text-muted-foreground">{description}</p>
          {children}
        </VStack>
      </NotebookSpread>
    </ReadableContent>
  );
}
