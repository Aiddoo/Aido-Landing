import { noop } from 'es-toolkit';
import { useSyncExternalStore } from 'react';

const subscribe = () => noop;

/** 방문자 시간대의 오늘. 정적 HTML과 첫 하이드레이션에서는 null이다. */
export function useToday() {
  const today = useSyncExternalStore(
    subscribe,
    () => new Date().toDateString(),
    () => null,
  );
  return today === null ? null : new Date(today);
}
