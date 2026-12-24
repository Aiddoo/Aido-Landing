'use client';

import { QueryErrorResetBoundary, type QueryKey, useQueryClient } from '@tanstack/react-query';
import { type ReactNode, Suspense, useSyncExternalStore } from 'react';
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';

export interface InviteQueryBoundaryProps {
  queryKey: QueryKey;
  pendingFallback: ReactNode;
  rejectedFallback: (props: FallbackProps) => ReactNode;
  children: ReactNode;
}

/**
 * 같은 미리보기를 읽는 블록 하나의 로딩·예상 밖 오류 경계. 없는 코드 같은 API 실패는 결과로 캐시되어
 * 여기 오지 않는다. 한 블록이 다시 조회해 성공하면 다른 블록의 경계도 함께 풀린다.
 */
export function InviteQueryBoundary({
  queryKey,
  pendingFallback,
  rejectedFallback,
  children,
}: InviteQueryBoundaryProps) {
  const dataUpdatedAt = useQueryDataUpdatedAt(queryKey);
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          resetKeys={[dataUpdatedAt]}
          fallbackRender={rejectedFallback}
        >
          <Suspense fallback={pendingFallback}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}

function useQueryDataUpdatedAt(queryKey: QueryKey) {
  const queryClient = useQueryClient();
  const subscribe = (onChange: () => void) => queryClient.getQueryCache().subscribe(onChange);
  const read = () => queryClient.getQueryState(queryKey)?.dataUpdatedAt ?? 0;
  return useSyncExternalStore(subscribe, read, read);
}
