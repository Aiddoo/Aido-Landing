import { describe, expect, it } from 'vitest';

import { ConsentPolicy, googleConsentDefault } from './consent.model';

const NOW = Date.UTC(2026, 0, 1);
const IN_180_DAYS = Date.UTC(2026, 5, 30);

describe('ConsentPolicy.toRecord', () => {
  it.each(['accepted', 'rejected'] as const)(
    '선택한 시각부터 180일간 %s 결정을 저장한다',
    (choice) => {
      // Given
      const chosenAt = Date.UTC(2026, 0, 1, 9, 30);

      // When
      const record = ConsentPolicy.toRecord(choice, chosenAt);

      // Then
      expect(record).toEqual({ choice, expiresAt: Date.UTC(2026, 5, 30, 9, 30) });
    },
  );
});

describe('ConsentPolicy.parseRecord', () => {
  it.each(['accepted', 'rejected'] as const)('만료 직전까지 %s 선택을 유지한다', (choice) => {
    // Given
    const value = JSON.stringify({ choice, expiresAt: IN_180_DAYS });

    // When
    const initial = ConsentPolicy.parseRecord(value, NOW);
    const lastValid = ConsentPolicy.parseRecord(value, IN_180_DAYS - 1);

    // Then
    expect(initial).toBe(choice);
    expect(lastValid).toBe(choice);
  });

  it.each([
    ['이미 만료된', NOW - 1],
    ['지금 만료된', NOW],
    ['180일을 넘긴', IN_180_DAYS + 1],
  ] as const)('%s 동의 기록은 다시 묻는다', (_, expiresAt) => {
    // Given
    const value = JSON.stringify({ choice: 'accepted', expiresAt });

    // When
    const consent = ConsentPolicy.parseRecord(value, NOW);

    // Then
    expect(consent).toBe('pending');
  });

  // Given
  it.each([
    null,
    'bad json',
    'true',
    '{"choice":"granted"}',
    '{"choice":"accepted","expiresAt":"forever"}',
    JSON.stringify({ choice: 'accepted', expiresAt: IN_180_DAYS, memberId: 'private' }),
  ])('빠졌거나 형식이 다른 저장값을 허용으로 보지 않는다 (%#)', (value) => {
    // When
    const consent = ConsentPolicy.parseRecord(value, NOW);

    // Then
    expect(consent).toBe('pending');
  });
});

describe('Google 동의 모드', () => {
  it('처음에는 분석과 광고 관련 저장을 모두 거부한다', () => {
    // Given
    const denied = {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    };

    // When
    const { wait_for_update, ...permissions } = googleConsentDefault;

    // Then
    expect(permissions).toEqual(denied);
    expect(wait_for_update).toBe(500);
  });

  // Given
  it.each([
    ['accepted', 'granted'],
    ['rejected', 'denied'],
    ['pending', 'denied'],
  ] as const)('명시적 수락일 때만 분석 저장을 허용한다 (%s)', (consent, storage) => {
    // When
    const update = ConsentPolicy.toGoogleUpdate(consent);

    // Then
    expect(update).toEqual({ analytics_storage: storage });
  });
});
