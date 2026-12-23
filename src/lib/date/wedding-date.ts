import {
  addDaysToDateString,
  getZonedCalendarDate,
  getZonedDateTimeUtcMs,
} from './timezone';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getWeddingEventTimestamp(
  weddingDate: string | null,
  weddingTime: string | null,
): number | null {
  if (!weddingDate || !weddingTime) return null;
  return getZonedDateTimeUtcMs(weddingDate, weddingTime);
}

export function formatWeddingDateArabic(
  weddingDate: string | null,
  weddingTime: string | null,
): string | null {
  const timestamp = getWeddingEventTimestamp(weddingDate, weddingTime);
  if (timestamp === null) return null;

  const formatter = new Intl.DateTimeFormat('ar-EG', {
    timeZone: 'Africa/Cairo',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  return formatter.format(new Date(timestamp));
}

export function getCountdownParts(
  targetTimestamp: number,
  nowTimestamp: number = Date.now(),
): CountdownParts | null {
  const remainingMs = targetTimestamp - nowTimestamp;
  if (remainingMs <= 0) return null;

  const totalSeconds = Math.floor(remainingMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function isAfterWeddingDay(
  weddingDate: string | null,
  now: Date = new Date(),
): boolean {
  if (!weddingDate || !/^\d{4}-\d{2}-\d{2}$/.test(weddingDate)) return false;
  const followingDay = addDaysToDateString(weddingDate, 1);
  return getZonedCalendarDate(now) >= followingDay;
}
