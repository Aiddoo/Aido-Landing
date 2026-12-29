import * as z from 'zod/mini';

export const CONSENT_KEY = 'aido.analytics-consent.v1';
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;

const consentRecordSchema = z.strictObject({
  choice: z.enum(['accepted', 'rejected']),
  expiresAt: z.number(),
});

type ConsentRecord = z.infer<typeof consentRecordSchema>;
export type ConsentChoice = ConsentRecord['choice'];
export type AnalyticsConsent = ConsentChoice | 'pending';
export type GoogleConsentUpdate = { analytics_storage: 'denied' | 'granted' };

/** gtag가 로드되기 전에 넣는 Consent Mode v2 기본값. 광고 관련 3종은 동의 후에도 바꾸지 않는다. */
export const googleConsentDefault = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500,
} as const;

export function toRecord(choice: ConsentChoice, now: number): ConsentRecord {
  return { choice, expiresAt: now + CONSENT_MAX_AGE };
}

/** 깨졌거나 만료됐거나 180일보다 먼 저장값은 동의로 보지 않는다. */
export function parseRecord(value: string | null, now: number): AnalyticsConsent {
  try {
    const input: unknown = JSON.parse(value ?? 'null');
    const { choice, expiresAt } = consentRecordSchema.parse(input);
    return now < expiresAt && expiresAt <= now + CONSENT_MAX_AGE ? choice : 'pending';
  } catch {
    return 'pending';
  }
}

export function toGoogleUpdate(consent: AnalyticsConsent): GoogleConsentUpdate {
  return { analytics_storage: consent === 'accepted' ? 'granted' : 'denied' };
}

export const ConsentPolicy = {
  toRecord,
  parseRecord,
  toGoogleUpdate,
};
