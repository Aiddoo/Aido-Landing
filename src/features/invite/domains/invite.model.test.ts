import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { ANDROID_APP_ID, APP_STORE_ID } from '@/lib/seo';

import {
  INVITE_CODE_ALPHABET,
  inviteCodeSchema,
  inviterSchema,
  InvitePolicy,
} from './invite.model';

const code = inviteCodeSchema.parse('BCD234');

describe('초대 코드 읽기', () => {
  it('서버가 발급한 27개 문자만 코드로 읽는다', () => {
    // Given
    const alphabet = '23456789BCDFGHJKMNPQRSTVWXZ';

    // When
    const allowed = Array.from(alphabet, (character) =>
      InvitePolicy.parseCode(character.repeat(6)),
    );

    // Then
    expect(INVITE_CODE_ALPHABET).toBe(alphabet);
    expect(allowed).toEqual(Array.from(alphabet, (character) => character.repeat(6)));
  });

  // Given
  it.each(['BCD234', ' bcd-234 ', 'bcd%2D234', 'BCD%20234'])(
    '%s에서 공백과 하이픈을 빼고 대문자로 읽는다',
    (segment) => {
      // When
      const parsed = InvitePolicy.parseCode(segment);

      // Then
      expect(parsed).toBe('BCD234');
    },
  );

  // Given
  it.each([
    '',
    'BCD23',
    'BCD2345',
    'BCDEF0',
    'AEIOU2',
    'BCD2%',
    '../../x',
    '<script>',
    'BCß23',
    'BCD23ſ',
  ])('허용한 여섯 글자로 이루어지지 않은 "%s"는 거부한다', (segment) => {
    // When
    const parsed = InvitePolicy.parseCode(segment);

    // Then
    expect(parsed).toBeNull();
  });

  // Given
  it.each([
    ['/i/bcd-234', 'BCD234'],
    ['/i/BCD234/', 'BCD234'],
    ['/ko/invite', null],
    ['/i/BCD/234', null],
  ] as const)('짧은 초대 경로만 해석한다 (%s)', (pathname, expected) => {
    // When
    const parsed = InvitePolicy.parseCodeFromPathname(pathname);

    // Then
    expect(parsed).toBe(expected);
  });
});

describe.each(locales)('%s 초대 스토어 링크', (locale) => {
  it('Google Play Install Referrer에 앱이 읽는 키로 코드를 싣는다', () => {
    // Given
    const links = InvitePolicy.storeLinks(code, locale);

    // When
    const url = new URL(links.googlePlay);

    // Then
    expect(url.searchParams.get('id')).toBe(ANDROID_APP_ID);
    expect(url.searchParams.get('hl')).toBe(locale);
    expect(url.searchParams.get('pcampaignid')).toBe('web_share');
    expect(url.searchParams.get('listing')).toBe('invite');
    expect(url.searchParams.get('referrer')).toBe('inviteCode=BCD234&utm_source=aido_landing');
    expect(url.search).toContain('referrer=inviteCode%3DBCD234%26utm_source%3Daido_landing');
  });

  it('코드가 없어도 초대 등록정보로 보내고 referrer는 싣지 않는다', () => {
    // Given
    const links = InvitePolicy.storeLinks(null, locale);

    // When
    const url = new URL(links.googlePlay);

    // Then
    expect(url.searchParams.get('hl')).toBe(locale);
    expect(url.searchParams.get('listing')).toBe('invite');
    expect(url.searchParams.has('referrer')).toBe(false);
  });

  it('App Store는 초대 코드 없이 같은 언어의 맞춤형 제품 페이지로 보낸다', () => {
    // Given
    const links = InvitePolicy.storeLinks(code, locale);

    // When
    const url = new URL(links.appStore);

    // Then
    expect(url.pathname).toBe(`${locale === 'ko' ? '/kr' : ''}/app/id${APP_STORE_ID}`);
    expect(Object.fromEntries(url.searchParams)).toEqual({
      l: locale,
      ppid: 'b02e9aa2-0e10-4fce-ba70-3bcf38b1a27d',
    });
  });
});

describe('보여도 되는 코드', () => {
  it('형식이 잘못돼 조회하지 않은 초대는 코드가 없다', () => {
    // Given
    const invitation = null;

    // When
    const result = InvitePolicy.shareableCode(invitation);

    // Then
    expect(result).toBeNull();
  });

  it.each([
    {
      situation: '정상 응답이면',
      preview: { status: 'ready', inviter: { name: '마루', catKey: null } },
    },
    { situation: '유효 여부를 알 수 없으면', preview: { status: 'failed', failure: 'unknown' } },
  ] as const)('$situation 복사와 스토어 전달에 쓸 코드를 유지한다', ({ preview }) => {
    // Given
    const validCode = inviteCodeSchema.parse('BCD234');

    // When
    const result = InvitePolicy.shareableCode({ code: validCode, preview });

    // Then
    expect(result).toBe(validCode);
  });

  it.each([
    { situation: '없는 링크', preview: { status: 'failed', failure: 'notFound' } },
    { situation: '바뀐 코드', preview: { status: 'failed', failure: 'changed' } },
    { situation: '사용 불가', preview: { status: 'failed', failure: 'unavailable' } },
  ] as const)('$situation 상태에서는 복사와 스토어 전달을 모두 막는다', ({ preview }) => {
    // Given
    const validCode = inviteCodeSchema.parse('BCD234');

    // When
    const result = InvitePolicy.shareableCode({ code: validCode, preview });

    // Then
    expect(result).toBeNull();
  });
});

describe('초대한 친구', () => {
  it('외부 필드는 버리고 잘못된 고양이 키를 모델에 들이지 않는다', () => {
    // Given
    const inviter = {
      name: '마루',
      catKey: 'siamese',
      userTag: 'private',
      profileImage: 'private',
    };

    // When
    const parsed = inviterSchema.parse(inviter);
    const unknown = inviterSchema.safeParse({ ...inviter, catKey: 'constructor' });

    // Then
    expect(parsed).toEqual({ name: '마루', catKey: 'siamese' });
    expect(unknown.success).toBe(false);
  });

  it('아는 고양이 키만 그림으로 바꾼다', () => {
    // Given
    const inviter = inviterSchema.parse({ name: null, catKey: 'siamese' });

    // When
    const image = InvitePolicy.inviterCat(inviter);
    const fallback = InvitePolicy.inviterCat(null);

    // Then
    expect(image).toBe('/app-assets/cat-siamese.webp');
    expect(fallback).toBe('/app-assets/cat-default.webp');
  });

  it.each([
    [null, '친구'],
    ['마루', '마루님이 초대했어요'],
    ['$&', '$&님이 초대했어요'],
  ] as const)(
    '친구 이름 %s의 특수 문자를 보존하고, 이름이 없으면 기본 문장을 쓴다',
    (name, expected) => {
      // Given
      const inviter = { name, catKey: null };

      // When
      const greeting = InvitePolicy.fillInviterName(inviter, '{name}님이 초대했어요', '친구');

      // Then
      expect(greeting).toBe(expected);
    },
  );
});
