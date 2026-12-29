export interface PlanComparison {
  rows: readonly { feature: string; free: string; premium: string }[];
}

export type PlanTableView = 'preview' | 'full';

const PREVIEW_ROW_COUNT = 6;

export function planTableRows(comparison: PlanComparison, view: PlanTableView) {
  const rows = view === 'preview' ? comparison.rows.slice(0, PREVIEW_ROW_COUNT) : comparison.rows;
  return rows.map(({ feature, free, premium }) => ({ label: feature, values: [free, premium] }));
}

export function planLimits(comparison: PlanComparison, plan: 'free' | 'premium') {
  return comparison.rows.map((row) => `${row.feature} ${row[plan]}`);
}

export const PlanComparisonPolicy = {
  tableRows: planTableRows,
  limits: planLimits,
};
