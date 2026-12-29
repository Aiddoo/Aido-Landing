import * as z from 'zod/mini';

import {
  featureGuidePath,
  featureGuideSlugs,
} from '@/features/feature-guides/data/feature-guide-routes';
import { type Locale, locales } from '@/i18n/config';
import { getPublicPath, localizedPath, type PublicPath, publicPaths } from '@/lib/public-routes';
import { sanitizeCampaign } from '@/lib/sanitize-campaign';
import { SITE_URL } from '@/lib/seo';

const localeSchema = z.enum(locales);
const featureSlugSchema = z.enum(featureGuideSlugs);

/** GA4와 Vercel에 같은 이름과 파라미터로 보낸다. 여기 없는 이벤트는 보내지 않는다. */
export const analyticsEventSchema = z.discriminatedUnion('name', [
  z.strictObject({
    name: z.literal('download_click'),
    store: z.enum(['app_store', 'google_play']),
    cta_placement: z.enum(['hero', 'download', 'invite']),
  }),
  z.strictObject({
    name: z.literal('select_content'),
    content_type: z.literal('feature_guide'),
    item_id: featureSlugSchema,
    cta_placement: z.enum(['home_guides', 'related_guides', 'features_hub']),
  }),
  z.strictObject({
    name: z.literal('language_switch'),
    target_locale: localeSchema,
  }),
  z.strictObject({
    name: z.literal('invite_code_copy'),
    copy_result: z.enum(['copied', 'manual']),
  }),
]);

const analyticsPageSchema = z.strictObject({
  location: z.url(),
  path: z.enum(locales.flatMap((locale) => publicPaths.map((path) => localizedPath(locale, path)))),
  type: z.enum([
    'home',
    'features',
    'compare',
    'feature_guide',
    'patch_notes',
    'terms',
    'privacy',
    'account_deletion',
    'invite',
  ]),
  locale: localeSchema,
  featureSlug: z.optional(featureSlugSchema),
});

export const analyticsConfigSchema = z.strictObject({
  providers: z
    .array(
      z.discriminatedUnion('id', [
        z.strictObject({
          id: z.literal('ga4'),
          measurementId: z.string().check(z.regex(/^G-[A-Z0-9]+$/)),
        }),
        z.strictObject({
          id: z.literal('vercel'),
          configuration: z.optional(z.string()),
          basePath: z.optional(z.string()),
        }),
      ]),
    )
    .check(
      z.refine(
        (providers) => new Set(providers.map((provider) => provider.id)).size === providers.length,
        'Duplicate analytics providers',
      ),
    ),
});

export type AnalyticsEvent = z.infer<typeof analyticsEventSchema>;
export type DownloadPlacement = Extract<
  AnalyticsEvent,
  { name: 'download_click' }
>['cta_placement'];
export type GuidePlacement = Extract<AnalyticsEvent, { name: 'select_content' }>['cta_placement'];
export type AnalyticsPage = z.infer<typeof analyticsPageSchema>;
export type AnalyticsConfig = z.infer<typeof analyticsConfigSchema>;
export type VercelAnalyticsConfig = Extract<AnalyticsConfig['providers'][number], { id: 'vercel' }>;

/** 주소에 언어가 없으면(`/`, `/i/{코드}`) 화면 언어로 집계한다. 공개 경로가 아니면 null이다. */
export function toPage(rawUrl: string, fallbackLocale: Locale): AnalyticsPage | null {
  const url = parseHttpUrl(rawUrl, SITE_URL);
  const path = url && getPublicPath(url.pathname);
  if (url === null || path === null) return null;

  const prefix = url.pathname.split('/')[1];
  const locale = locales.find((item) => item === prefix) ?? fallbackLocale;
  const featureSlug = featureGuideSlugs.find((slug) => featureGuidePath(slug) === path);
  const location = new URL(localizedPath(locale, path), SITE_URL);
  // 초대 코드는 UTM 값에도 들어갈 수 있어 초대 경로에서는 쿼리를 모두 버린다.
  if (path !== '/invite') location.search = sanitizeCampaign(url.searchParams).toString();

  const page = analyticsPageSchema.safeParse({
    location: location.href,
    path: location.pathname,
    type: featureSlug ? 'feature_guide' : toPageType(path),
    locale,
    ...(featureSlug ? { featureSlug } : {}),
  });
  return page.success ? page.data : null;
}

/** 하위 페이지(`/patch-notes/1-19-0`)는 상위 페이지와 같은 종류로 센다. */
function toPageType(path: PublicPath) {
  const [, section = ''] = path.split('/');
  return section === '' ? 'home' : section.replaceAll('-', '_');
}

export function toReferrer(rawUrl: string) {
  return parseHttpUrl(rawUrl)?.origin ?? '';
}

function parseHttpUrl(rawUrl: string, base?: string) {
  try {
    const url = new URL(rawUrl, base);
    return /^https?:$/.test(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

/** 서버 컴포넌트의 링크도 클라이언트 경계 없이 이벤트를 남기도록 data 속성에 싣는다. */
export function toAttributes(event: AnalyticsEvent) {
  return { 'data-analytics': JSON.stringify(event) };
}

export function parseAttributes(attribute: string | undefined): AnalyticsEvent | null {
  if (attribute === undefined) return null;
  try {
    const input: unknown = JSON.parse(attribute);
    return analyticsEventSchema.parse(input);
  } catch {
    return null;
  }
}

export function eventForPage(page: AnalyticsPage, candidate: unknown): AnalyticsEvent | null {
  const result = analyticsEventSchema.safeParse(candidate);
  if (!result.success) return null;
  const event = result.data;
  if (event.name === 'language_switch' && event.target_locale === page.locale) return null;
  return event;
}

export const AnalyticsPolicy = {
  toPage,
  toReferrer,
  toAttributes,
  parseAttributes,
  eventForPage,
};
