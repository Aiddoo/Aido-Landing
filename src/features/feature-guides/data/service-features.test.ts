import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { serviceFeatures } from './service-features';

describe('기능 소개 탭', () => {
  it.each(locales)('%s의 각 캡처에 화면 키로 연결한 설명이 하나씩 있다', (locale) => {
    // Given
    const { captions } = getMessages(locale).services;

    // When
    const screenshots = serviceFeatures.flatMap(({ screenshots }) => [...screenshots]);

    // Then
    expect(Object.keys(captions).toSorted()).toEqual(screenshots.toSorted());
    for (const key of screenshots) expect(captions[key].trim(), key).not.toBe('');
  });

  it.each(locales)('%s에서 같은 기기로 찍은 리포트와 배지의 설명을 구분한다', (locale) => {
    // Given
    const { captions } = getMessages(locale).services;

    // When
    const { report, badges } = captions;

    // Then
    expect(report).not.toBe(badges);
  });
});
