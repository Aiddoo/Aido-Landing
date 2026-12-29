import * as z from 'zod/mini';

import type { Locale } from '@/i18n/config';
import { INVITE_LINK_PATTERN } from '@/lib/invite-link';
import { profileCatKeys, profileCats } from '@/lib/profile-cats';
import { getDownloadLinks, type StoreLinks } from '@/lib/seo';

/** 서버 계약(@aido/api INVITE_CODE)과 같다. 랜딩은 별도 저장소라 값을 복제하고 테스트로 고정한다. */
export const INVITE_CODE_ALPHABET = '23456789BCDFGHJKMNPQRSTVWXZ';
const INVITE_CODE_LENGTH = 6;
const INVITE_PRODUCT_PAGE_ID = 'b02e9aa2-0e10-4fce-ba70-3bcf38b1a27d';

export const inviteCodeSchema = z
  .string()
  .check(z.regex(new RegExp(`^[${INVITE_CODE_ALPHABET}]{${INVITE_CODE_LENGTH}}$`)))
  .brand<'InviteCode'>();

export const inviterSchema = z.object({
  name: z.nullable(z.string()),
  catKey: z.nullable(z.enum(profileCatKeys)),
});

export type InviteCode = z.infer<typeof inviteCodeSchema>;
export type Inviter = z.infer<typeof inviterSchema>;

/** API가 알려 준 실패. 값은 문구 `invite.errors`의 키와 같다. */
export type InvitePreviewFailure = 'notFound' | 'changed' | 'unavailable' | 'unknown';
export type InviteFailure = InvitePreviewFailure | 'invalidCode' | 'renderError';

export type InvitePreview =
  | { status: 'ready'; inviter: Inviter }
  | { status: 'failed'; failure: InvitePreviewFailure };

export type InvitePreviewState = InvitePreview | { status: 'pending' | 'renderError' };

export function parseInviteCode(segment: string): InviteCode | null {
  const decoded = decodeSegment(segment);
  // 대문자로 바꾸면 ß처럼 허용한 영문자로 변하는 문자가 있다.
  if (decoded === null || /[^A-Za-z0-9\s-]/.test(decoded)) return null;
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

export function parseInviteCodeFromPathname(pathname: string): InviteCode | null {
  const segment = INVITE_LINK_PATTERN.exec(pathname)?.[1];
  return segment === undefined ? null : parseInviteCode(segment);
}

/** 화면에 보이고 스토어로 넘겨도 되는 코드. 조회만 실패한 코드는 아직 유효할 수 있어 그대로 쓴다. */
export function getShareableCode(preview: InvitePreviewState, code: InviteCode): InviteCode | null {
  if (preview.status === 'pending' || preview.status === 'ready') return code;
  if (preview.status === 'failed' && preview.failure === 'unknown') return code;
  return null;
}

export function getInviteStoreLinks(code: InviteCode | null, locale: Locale): StoreLinks {
  const links = getDownloadLinks(locale);
  const appStore = new URL(links.appStore);
  appStore.searchParams.set('ppid', INVITE_PRODUCT_PAGE_ID);

  const googlePlay = new URL(links.googlePlay);
  googlePlay.searchParams.set('listing', 'invite');

  if (code !== null) {
    // Android 앱이 Install Referrer 안의 inviteCode를 읽어 가입 화면에 채운다.
    const referrer = new URLSearchParams({ inviteCode: code, utm_source: 'aido_landing' });
    googlePlay.searchParams.set('referrer', referrer.toString());
  }

  return { appStore: appStore.href, googlePlay: googlePlay.href };
}

export function getInviterCat(inviter: Inviter | null) {
  return profileCats[inviter?.catKey ?? 'default'];
}

export function fillInviterName(inviter: Inviter, template: string, fallback: string) {
  const { name } = inviter;
  return name === null ? fallback : template.replace('{name}', () => name);
}

export const InvitePolicy = {
  parseCode: parseInviteCode,
  parseCodeFromPathname: parseInviteCodeFromPathname,
  shareableCode: getShareableCode,
  storeLinks: getInviteStoreLinks,
  inviterCat: getInviterCat,
  fillInviterName,
};
