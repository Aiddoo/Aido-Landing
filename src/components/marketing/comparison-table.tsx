import { Check } from 'lucide-react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { cn } from '@/lib/utils';

export interface ComparisonRow {
  label: string;
  /** columns와 같은 순서 */
  values: readonly string[];
}

export interface ComparisonTableProps {
  locale: Locale;
  caption: string;
  labelHeader: string;
  columns: readonly string[];
  /** 강조할 열. columns의 순번이다. */
  highlightedColumn?: number;
  /** 성격이 비슷한 행 묶음. 묶음 사이에는 더 진한 선을 긋는다. */
  groups: readonly (readonly ComparisonRow[])[];
}

/** 왼쪽 열에 항목, 나머지 열에 값을 놓는 비교표 */
export function ComparisonTable({
  locale,
  caption,
  labelHeader,
  columns,
  highlightedColumn,
  groups,
}: ComparisonTableProps) {
  // 열이 많은 표는 좁은 화면에서 옆으로 밀어 보고, 항목 열은 왼쪽에 붙어 있는다.
  const wide = columns.length > 2;
  const labelClass = wide
    ? 'max-md:sticky max-md:left-0 max-md:z-1 max-md:w-32 max-md:bg-card max-md:shadow-[8px_0_8px_-8px_rgb(24_16_40/0.25)]'
    : undefined;
  return (
    <Table aria-label={caption} className={wide ? 'max-md:min-w-215' : undefined}>
      <TableHeader>
        <TableRow>
          <TableHead
            scope="col"
            className={cn('border-b-2 border-rule align-bottom text-muted-foreground', labelClass)}
          >
            {labelHeader}
          </TableHead>
          {columns.map((column, index) => (
            <TableHead
              key={column}
              scope="col"
              className={cn(
                'border-b-2 border-rule pt-5 align-bottom text-muted-foreground',
                index === highlightedColumn &&
                  'bg-highlight font-display text-[1.6rem] leading-none font-bold text-foreground max-sm:text-title',
              )}
            >
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      {groups.map((rows, groupIndex) => (
        <TableBody key={rows[0]?.label}>
          {rows.map((row, rowIndex) => {
            const separator = cn(
              groupIndex + rowIndex > 0 && 'border-t',
              groupIndex > 0 && rowIndex === 0 && 'border-t-2 border-rule',
            );
            return (
              <TableRow key={row.label}>
                <TableHead scope="row" className={cn(separator, labelClass)}>
                  {row.label}
                </TableHead>
                {row.values.map((value, index) => (
                  <TableCell
                    key={columns[index]}
                    className={cn(
                      separator,
                      index === highlightedColumn && 'bg-highlight font-bold',
                    )}
                  >
                    <ComparisonValue locale={locale} value={value} />
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      ))}
    </Table>
  );
}

function ComparisonValue({ locale, value }: { locale: Locale; value: string }) {
  const { supported, missing } = getMessages(locale).comparisonValues;
  if (supported.includes(value))
    return (
      <span className="inline-flex items-center gap-1.5">
        <Check aria-hidden="true" className="size-4.5 text-stamp" strokeWidth={3} />
        {value}
      </span>
    );
  return (
    <span className={missing.includes(value) ? 'text-muted-foreground' : undefined}>{value}</span>
  );
}
