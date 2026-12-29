import { latestRelease } from '@/features/updates/data/patch-notes';
import { latestContentDate } from '@/lib/content-date';

const HOME_CONTENT_UPDATED_AT = '2026-12-29';

export const homeUpdatedAt = latestContentDate([HOME_CONTENT_UPDATED_AT, latestRelease.date]);
