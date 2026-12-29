import {
  type AnalyticsConsent,
  CONSENT_KEY,
  type ConsentChoice,
  ConsentPolicy,
} from '../domains/consent.model';

declare global {
  interface Navigator {
    readonly globalPrivacyControl?: boolean;
  }
}

export interface ConsentPlatform {
  read(): string | null;
  write(value: string): void;
  remove(): void;
  now(): number;
  privacyOptOut(): boolean;
  subscribe(callback: () => void): () => void;
}

const EXPIRY_CHECK_MS = 60_000;

export const browserConsentPlatform: ConsentPlatform = {
  read: () => localStorage.getItem(CONSENT_KEY),
  write: (value) => localStorage.setItem(CONSENT_KEY, value),
  remove: () => localStorage.removeItem(CONSENT_KEY),
  now: Date.now,
  privacyOptOut,
  subscribe(callback) {
    window.addEventListener('storage', callback);
    const timer = window.setInterval(callback, EXPIRY_CHECK_MS);
    return () => {
      window.removeEventListener('storage', callback);
      window.clearInterval(timer);
    };
  },
};

export function privacyOptOut() {
  return (
    typeof navigator !== 'undefined' &&
    (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true)
  );
}

export type ConsentStore = ReturnType<typeof createConsentStore>;

export function createConsentStore(platform: ConsentPlatform) {
  const listeners = new Set<() => void>();
  let hasStorageFailed = false;
  let unsubscribe: (() => void) | undefined;

  function notify() {
    for (const listener of listeners) listener();
  }

  function getSnapshot(): AnalyticsConsent {
    if (platform.privacyOptOut()) return 'rejected';
    if (hasStorageFailed) return 'pending';
    try {
      return ConsentPolicy.parseRecord(platform.read(), platform.now());
    } catch {
      return 'pending';
    }
  }

  function subscribe(callback: () => void) {
    listeners.add(callback);
    unsubscribe ??= platform.subscribe(notify);
    return () => {
      listeners.delete(callback);
      if (listeners.size > 0) return;
      unsubscribe?.();
      unsubscribe = undefined;
    };
  }

  function removePreviousConsent() {
    try {
      platform.remove();
    } catch {
      // 삭제도 막힌 경우 현재 탭에서는 hasStorageFailed가 이전 동의를 차단한다.
    }
  }

  /** 저장했으면 true. 저장소가 막히면 이전 동의도 쓰지 않는다. */
  function choose(choice: ConsentChoice) {
    if (choice === 'accepted' && platform.privacyOptOut()) return false;
    try {
      platform.write(JSON.stringify(ConsentPolicy.toRecord(choice, platform.now())));
      hasStorageFailed = false;
    } catch {
      hasStorageFailed = true;
      if (choice === 'rejected') removePreviousConsent();
    }
    notify();
    return !hasStorageFailed;
  }

  return {
    getSnapshot,
    getServerSnapshot: (): AnalyticsConsent => 'pending',
    subscribe,
    choose,
  };
}
