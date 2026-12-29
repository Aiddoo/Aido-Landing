import 'server-only';
import { match } from 'ts-pattern';
import * as z from 'zod/mini';

import { API_URL } from '@/lib/seo';

import {
  type InviteCode,
  type InvitePreview,
  type InvitePreviewFailure,
  inviterSchema,
} from '../domains/invite.model';

const REQUEST_TIMEOUT_MS = 8_000;

const previewResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    inviter: z.object({
      name: inviterSchema.shape.name,
      profileImage: z.catch(inviterSchema.shape.catKey, null),
    }),
  }),
});

const errorResponseSchema = z.object({ error: z.object({ code: z.string() }) });

/** 쿠키와 인증 없이 읽는 공개 API. 실패도 화면 상태라서 reject하지 않는다. */
export async function fetchInvitePreview(code: InviteCode): Promise<InvitePreview> {
  try {
    const response = await fetch(`${API_URL}/v1/invites/${encodeURIComponent(code)}`, {
      method: 'GET',
      credentials: 'omit',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) return { status: 'failed', failure: toFailure(response.status, body) };

    const { name, profileImage } = previewResponseSchema.parse(body).data.inviter;
    return { status: 'ready', inviter: { name, catKey: profileImage } };
  } catch {
    return { status: 'failed', failure: 'unknown' };
  }
}

function toFailure(status: number, body: unknown): InvitePreviewFailure {
  const result = errorResponseSchema.safeParse(body);
  return match({ status, code: result.data?.error.code })
    .returnType<InvitePreviewFailure>()
    .with({ code: 'INVITE_2101' }, () => 'notFound')
    .with({ code: 'INVITE_2102' }, () => 'changed')
    .with({ code: 'INVITE_2105' }, () => 'unavailable')
    .with({ status: 404 }, () => 'notFound')
    .with({ status: 410 }, () => 'changed')
    .with({ status: 403 }, () => 'unavailable')
    .otherwise(() => 'unknown');
}
