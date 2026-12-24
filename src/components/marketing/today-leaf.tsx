'use client';

import { CalendarLeaf, type CalendarLeafProps } from '@/components/sketch/calendar-leaf';
import { useToday } from '@/hooks/use-today';
import type { Locale } from '@/i18n/config';

export type TodayLeafProps = Omit<CalendarLeafProps, 'header' | 'footer' | 'children'> & {
  locale: Locale;
};

/** 오늘 날짜가 적힌 일력. 방문자의 날짜를 알기 전에는 자리만 잡아 둔다. */
export function TodayLeaf({ locale, ...props }: TodayLeafProps) {
  const today = useToday();
  const format = (options: Intl.DateTimeFormatOptions) =>
    today === null ? '\u00a0' : new Intl.DateTimeFormat(locale, options).format(today);
  return (
    <CalendarLeaf
      header={format({ month: 'long' })}
      footer={format({ weekday: 'long' })}
      {...props}
    >
      {today === null ? '\u00a0' : today.getDate()}
    </CalendarLeaf>
  );
}
