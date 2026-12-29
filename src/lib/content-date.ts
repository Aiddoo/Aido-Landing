/** 발행·편집 날짜는 YYYY-MM-DD로 기록한다. */
export function latestContentDate(dates: readonly [string, ...string[]]) {
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}
