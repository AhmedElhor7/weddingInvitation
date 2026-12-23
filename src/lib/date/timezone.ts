export const WEDDING_TIMEZONE = 'Africa/Cairo';

export function getTimezoneOffsetMinutes(atUtc: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: WEDDING_TIMEZONE,
    timeZoneName: 'shortOffset',
  }).formatToParts(atUtc);

  const name = parts.find((part) => part.type === 'timeZoneName')?.value ?? 'GMT+2';
  const match = /GMT([+-])(\d{1,2})(?::(\d{2}))?/.exec(name);
  if (!match) return 120;

  const sign = match[1] === '-' ? -1 : 1;
  const hours = Number(match[2]);
  const minutes = Number(match[3] ?? 0);
  return sign * (hours * 60 + minutes);
}

export function getZonedDateTimeUtcMs(date: string, time: string): number | null {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const timeMatch = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(time);
  if (!dateMatch || !timeMatch) return null;

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59) return null;

  const naiveUtc = Date.UTC(year, month - 1, day, hour, minute);
  const firstOffset = getTimezoneOffsetMinutes(new Date(naiveUtc));
  let utcMs = naiveUtc - firstOffset * 60_000;
  const secondOffset = getTimezoneOffsetMinutes(new Date(utcMs));
  if (secondOffset !== firstOffset) {
    utcMs = naiveUtc - secondOffset * 60_000;
  }
  return utcMs;
}

export function getZonedCalendarDate(at: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: WEDDING_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(at);

  const year = parts.find((part) => part.type === 'year')?.value ?? '';
  const month = parts.find((part) => part.type === 'month')?.value ?? '';
  const day = parts.find((part) => part.type === 'day')?.value ?? '';
  return `${year}-${month}-${day}`;
}

export function addDaysToDateString(date: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;
  const utc = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const next = new Date(utc + days * 86_400_000);
  return next.toISOString().slice(0, 10);
}
