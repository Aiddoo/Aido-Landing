import type { Locale } from '@/i18n/config';
import { formatContentDate } from '@/lib/format-content-date';

export interface UpdatedAtProps {
  locale: Locale;
  label: string;
  /** YYYY-MM-DD */
  date: string;
}

export function UpdatedAt({ locale, label, date }: UpdatedAtProps) {
  return (
    <p className="text-caption text-muted-foreground">
      {label} <time dateTime={date}>{formatContentDate(date, locale)}</time>
    </p>
  );
}
