import { afterEach, describe, expect, it, vi } from 'vitest';

import { type ConsentPlatform, createConsentStore, privacyOptOut } from './consent-store';

function createPlatform(overrides: Partial<ConsentPlatform> = {}): ConsentPlatform {
  let value: string | null = null;
  return {
    read: () => value,
    write: (next) => {
      value = next;
    },
    now: () => 1_000,
    privacyOptOut: () => false,
    subscribe: () => () => {},
    ...overrides,
  };
}

describe('createConsentStore', () => {
  it('선택하기 전에는 pending이고, 동의한 뒤에도 거부로 바꿀 수 있다', () => {
    // Given
    const store = createConsentStore(createPlatform());
    expect(store.getSnapshot()).toBe('pending');

    // When / Then
    store.choose('accepted');
    expect(store.getSnapshot()).toBe('accepted');
    store.choose('rejected');
    expect(store.getSnapshot()).toBe('rejected');
  });

  it('구독자가 여럿이어도 저장소는 한 번만 구독하고, 모두 떠나면 해제한다', () => {
    // Given
    const unsubscribe = vi.fn();
    const subscribe = vi.fn(() => unsubscribe);
    const store = createConsentStore(createPlatform({ subscribe }));
    const callback = vi.fn();
    const first = store.subscribe(callback);
    const second = store.subscribe(vi.fn());

    // When
    store.choose('accepted');
    first();
    second();

    // Then
    expect(subscribe).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledTimes(1);
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('저장이 막히면 이전 동의를 쓰지 않고 구독자에게 알린다', () => {
    // Given
    const platform = createPlatform();
    const store = createConsentStore(platform);
    const callback = vi.fn();
    store.subscribe(callback);
    store.choose('accepted');

    // When
    platform.write = () => {
      throw new Error('blocked');
    };
    const isSaved = store.choose('rejected');

    // Then
    expect(isSaved).toBe(false);
    expect(store.getSnapshot()).toBe('pending');
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('DNT·GPC를 켠 방문자는 저장된 동의가 있어도 거부로 본다', () => {
    // Given
    const platform = createPlatform();
    const store = createConsentStore(platform);
    store.choose('accepted');

    // When
    platform.privacyOptOut = () => true;

    // Then
    expect(store.getSnapshot()).toBe('rejected');
    expect(store.choose('accepted')).toBe(false);
  });

  it('저장소를 읽을 수 없으면 pending이다', () => {
    const platform = createPlatform({
      read: () => {
        throw new Error('blocked');
      },
    });
    expect(createConsentStore(platform).getSnapshot()).toBe('pending');
  });
});

describe('privacyOptOut', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    [{ doNotTrack: '1' }, true],
    [{ globalPrivacyControl: true }, true],
    [{ doNotTrack: '0', globalPrivacyControl: false }, false],
  ])('%o → %s', (signals, expected) => {
    vi.stubGlobal('navigator', signals);
    expect(privacyOptOut()).toBe(expected);
  });
});
