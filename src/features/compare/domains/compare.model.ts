const compareApps = ['aido', 'todomate', 'ticktick', 'todoist'] as const;

type App = (typeof compareApps)[number];
type ValuesByApp = Record<App, string>;
type ComparisonRow = { feature: string } & ValuesByApp;

export interface Comparison {
  apps: ValuesByApp;
  rowGroups: readonly (readonly ComparisonRow[])[];
}

export function comparisonTable(comparison: Comparison) {
  return {
    columns: compareApps.map((app) => comparison.apps[app]),
    highlightedColumn: compareApps.indexOf('aido'),
    groups: comparison.rowGroups.map((rows) =>
      rows.map((row) => ({
        label: row.feature,
        values: compareApps.map((app) => row[app]),
      })),
    ),
  };
}

export const ComparePolicy = { table: comparisonTable };
