import { describe, expect, it } from 'vitest';

import { CONSENT_MAX_AGE, ConsentPolicy, googleConsentDefault } from './consent.model';

const NOW = 1_000;

describe('ConsentPolicy.parseRecord', () => {
  it.each(['accepted', 'rejected'] as const)('180일 안의 %s 선택을 그대로 읽는다', (choice) => {
    // Given
    const record = ConsentPolicy.toRecord(choice, NOW);

    // When
    const consent = ConsentPolicy.parseRecord(JSON.stringify(record), NOW);

    // Then
    expect(consent).toBe(choice);
  });

  it.each([
    ['지금 만료된', NOW],
    ['180일을 넘긴', NOW + CONSENT_MAX_AGE + 1],
  ])('%s 저장값은 다시 묻는다', (_, expiresAt) => {
    const value = JSON.stringify({ choice: 'accepted', expiresAt });
    expect(ConsentPolicy.parseRecord(value, NOW)).toBe('pending');
  });

  it.each([
    null,
    'bad json',
    'true',
    '{"choice":"granted"}',
    '{"choice":"accepted","expiresAt":"forever"}',
  ])('깨진 저장값 %s는 동의로 보지 않는다', (value) => {
    expect(ConsentPolicy.parseRecord(value, NOW)).toBe('pending');
  });
});

describe('Google 동의 모드', () => {
  it('기본값은 모든 저장을 거부한다', () => {
    expect(googleConsentDefault).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
    });
  });

  it('직접 동의했을 때만 분석 저장을 허용한다', () => {
    expect(ConsentPolicy.toGoogleUpdate('accepted')).toEqual({ analytics_storage: 'granted' });
    expect(ConsentPolicy.toGoogleUpdate('rejected')).toEqual({ analytics_storage: 'denied' });
    expect(ConsentPolicy.toGoogleUpdate('pending')).toEqual({ analytics_storage: 'denied' });
  });
});
