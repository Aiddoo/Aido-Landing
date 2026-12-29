import { latestContentDate } from '@/lib/content-date';

export interface FeedItem {
  title: string;
  description: string;
  link: string;
  date: string;
}

export interface FeedCatalog {
  updatedAt: string;
  guides: readonly FeedItem[];
  highlights: readonly FeedItem[];
  updates: readonly FeedItem[];
}

const TARGET_ITEM_COUNT = 40;

export function newestFirst(left: FeedItem, right: FeedItem) {
  return right.date.localeCompare(left.date);
}

/** 별도 주소가 있는 가이드와 버전 소개를 보존하고, 남는 자리에 패치노트 항목을 싣는다. */
export function selectFeedItems(catalog: FeedCatalog) {
  const { guides, highlights, updates, updatedAt } = catalog;
  const capacity = Math.max(0, TARGET_ITEM_COUNT - guides.length - highlights.length);
  const recentUpdates = updates.toSorted(newestFirst).slice(0, capacity);
  const items = [...highlights, ...recentUpdates, ...guides].toSorted(newestFirst);
  return {
    items,
    updatedAt: latestContentDate([updatedAt, ...items.map(({ date }) => date)]),
  };
}

export const FeedPolicy = { select: selectFeedItems };
