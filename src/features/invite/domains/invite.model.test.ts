import { describe, expect, it } from 'vitest';

import { locales } from '@/i18n/config';
import { ANDROID_APP_ID, APP_STORE_ID } from '@/lib/seo';

import {
  INVITE_CODE_ALPHABET,
  inviteCodeSchema,
  inviterSchema,
  InvitePolicy,
  type InvitePreview,
} from './invite.model';

const code = inviteCodeSchema.parse('BCD234');

describe('초대 코드 읽기', () => {
  it('서버와 같은 27자 알파벳만 쓴다', () => {
    expect(INVITE_CODE_ALPHABET).toHaveLength(27);
    // 헷갈리는 0·1·I·L·O·U·Y와 모음 A·E는 없다.
    expect(INVITE_CODE_ALPHABET).not.toMatch(/[01ILOUYAE]/);
  });

  it.each(['BCD234', ' bcd-234 ', 'bcd%2D234', 'BCD%20234'])('%s를 BCD234로 읽는다', (segment) => {
    expect(InvitePolicy.parseCode(segment)).toBe('BCD234');
  });

  it.each(['', 'BCD23', 'BCD2345', 'BCDEF0', 'AEIOU2', 'BCD2%', '../../x', '<script>'])(
    '형식이 틀린 "%s"는 읽지 않는다',
    (segment) => {
      expect(InvitePolicy.parseCode(segment)).toBeNull();
    },
  );

  it('/i/{코드} 주소에서만 읽는다', () => {
    expect(InvitePolicy.parseCodeFromPathname('/i/bcd-234')).toBe('BCD234');
    expect(InvitePolicy.parseCodeFromPathname('/i/BCD234/')).toBe('BCD234');
    expect(InvitePolicy.parseCodeFromPathname('/ko/invite')).toBeNull();
    expect(InvitePolicy.parseCodeFromPathname('/i/BCD/234')).toBeNull();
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
  const ready: InvitePreview = { status: 'ready', inviter: { name: '마루', catKey: null } };

  it('응답을 기다릴 때는 복사를 허용하고 화면 오류가 나면 차단한다', () => {
    // Given
    const valid = inviteCodeSchema.parse('BCD234');

    // When
    const pending = InvitePolicy.shareableCode({ status: 'pending' }, valid);
    const rejected = InvitePolicy.shareableCode({ status: 'renderError' }, valid);

    // Then
    expect(pending).toBe(valid);
    expect(rejected).toBeNull();
  });

  it('조회에 성공했거나 조회만 실패했으면 그대로 쓴다', () => {
    expect(InvitePolicy.shareableCode(ready, code)).toBe('BCD234');
    expect(InvitePolicy.shareableCode({ status: 'failed', failure: 'unknown' }, code)).toBe(
      'BCD234',
    );
  });

  it.each(['notFound', 'changed', 'unavailable'] as const)('%s 링크의 코드는 숨긴다', (failure) => {
    expect(InvitePolicy.shareableCode({ status: 'failed', failure }, code)).toBeNull();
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
    expect(InvitePolicy.inviterCat({ name: null, catKey: 'siamese' })).toBe(
      '/app-assets/cat-siamese.webp',
    );
    expect(InvitePolicy.inviterCat(null)).toBe('/app-assets/cat-default.webp');
  });

  it('이름이 없으면 이름 없는 문장을 쓰고, 이름의 특수 문자는 그대로 보여 준다', () => {
    const fill = (name: string | null) =>
      InvitePolicy.fillInviterName({ name, catKey: null }, '{name}님이 초대했어요', '친구');
    expect(fill(null)).toBe('친구');
    expect(fill('마루')).toBe('마루님이 초대했어요');
    expect(fill('$&')).toBe('$&님이 초대했어요');
  });
});
