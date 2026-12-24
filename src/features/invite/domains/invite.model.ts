import * as z from 'zod/mini';

import { INVITE_LINK_PATTERN } from '@/lib/invite-link';
import { isProfileCatKey, profileCats } from '@/lib/profile-cats';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/seo';

/** 서버 계약(@aido/api INVITE_CODE)과 같다. 랜딩은 별도 저장소라 값을 복제하고 테스트로 고정한다. */
export const INVITE_CODE_ALPHABET = '23456789BCDFGHJKMNPQRSTVWXZ';
const INVITE_CODE_LENGTH = 6;

export const inviteCodeSchema = z
  .string()
  .check(z.regex(new RegExp(`^[${INVITE_CODE_ALPHABET}]{${INVITE_CODE_LENGTH}}$`)))
  .brand<'InviteCode'>();

export const inviterSchema = z.object({
  name: z.nullable(z.string()),
  profileImage: z.nullable(z.string()),
});

export type InviteCode = z.infer<typeof inviteCodeSchema>;
type Inviter = z.infer<typeof inviterSchema>;

/** API가 알려 준 실패. 값은 문구 `invite.errors`의 키와 같다. */
export type InvitePreviewFailure = 'notFound' | 'changed' | 'unavailable' | 'unknown';
export type InviteFailure = InvitePreviewFailure | 'invalidCode' | 'renderError';

export type InvitePreview =
  | { status: 'ready'; inviter: Inviter }
  | { status: 'failed'; failure: InvitePreviewFailure };

export const InvitePolicy = {
  parseCode: parseInviteCode,
  parseCodeFromPathname: parseInviteCodeFromPathname,
  shareableCode: getShareableCode,
  playStoreUrl: buildPlayStoreInviteUrl,
  toPublicInviter,
  inviterCat: getInviterCat,
  fillInviterName,
} as const;

/** 초대 혜택을 앞세운 App Store 맞춤형 제품 페이지. 승인 전에는 기본 페이지로 열린다. */
export const APP_STORE_INVITE_URL = `${APP_STORE_URL}?ppid=b02e9aa2-0e10-4fce-ba70-3bcf38b1a27d`;

function parseInviteCode(segment: string): InviteCode | null {
  const decoded = decodeSegment(segment);
  if (decoded === null) return null;
  const result = inviteCodeSchema.safeParse(decoded.replaceAll(/[\s-]/g, '').toUpperCase());
  return result.success ? result.data : null;
}

function decodeSegment(segment: string) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

function parseInviteCodeFromPathname(pathname: string): InviteCode | null {
  const segment = INVITE_LINK_PATTERN.exec(pathname)?.[1];
  return segment === undefined ? null : parseInviteCode(segment);
}

/** 화면에 보이고 스토어로 넘겨도 되는 코드. 조회만 실패한 코드는 아직 유효할 수 있어 그대로 쓴다. */
function getShareableCode(preview: InvitePreview, code: InviteCode): InviteCode | null {
  if (preview.status === 'ready' || preview.failure === 'unknown') return code;
  return null;
}

function buildPlayStoreInviteUrl(code: InviteCode | null) {
  const url = `${PLAY_STORE_URL}&listing=invite&pcampaignid=web_share`;
  if (code === null) return url;
  // 앱의 parseInstallReferrerInviteCode가 `inviteCode` 키를 읽는다. 이름을 바꾸면 자동 입력이 끊긴다.
  const referrer = new URLSearchParams({ inviteCode: code, utm_source: 'aido_landing' });
  return `${url}&referrer=${encodeURIComponent(referrer.toString())}`;
}

/** 외부 이미지 주소와 추가 필드는 브라우저로 내려보내지 않는다. */
function toPublicInviter({ name, profileImage }: Inviter): Inviter {
  const isKnownCat = profileImage !== null && isProfileCatKey(profileImage);
  return { name, profileImage: isKnownCat ? profileImage : null };
}

function getInviterCat(inviter: Inviter | null) {
  const key = inviter?.profileImage ?? 'default';
  return isProfileCatKey(key) ? profileCats[key] : profileCats.default;
}

function fillInviterName(inviter: Inviter, template: string, fallback: string) {
  return inviter.name === null ? fallback : template.replace('{name}', () => inviter.name ?? '');
}
