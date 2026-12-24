import {
  defaultShouldDehydrateQuery,
  environmentManager,
  QueryClient,
} from '@tanstack/react-query';

const STALE_TIME_MS = 5 * 60_000;

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: STALE_TIME_MS, retry: false, refetchOnWindowFocus: false },
      dehydrate: {
        // 기다리지 않고 시작한 조회도 스트리밍으로 내려보내 브라우저가 다시 요청하지 않게 한다.
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) || query.state.status === 'pending',
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/** 서버는 요청마다 새로 만들어 방문자끼리 캐시를 나누지 않고, 브라우저는 하나를 재사용한다. */
export function getQueryClient() {
  if (environmentManager.isServer()) return makeQueryClient();
  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}
