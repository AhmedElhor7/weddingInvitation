import { getZonedDateTimeUtcMs } from '@/lib/date/timezone';

function formatUtcCompact(timestamp: number): string {
  return new Date(timestamp).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildGoogleCalendarUrl(input: {
  title: string;
  date: string | null;
  time: string | null;
  venue?: string | null;
}): string | null {
  if (!input.date || !input.time) return null;
  const startMs = getZonedDateTimeUtcMs(input.date, input.time);
  if (startMs === null) return null;

  const endMs = startMs + 3 * 60 * 60 * 1000;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: input.title,
    dates: `${formatUtcCompact(startMs)}/${formatUtcCompact(endMs)}`,
    ctz: 'Africa/Cairo',
    details: 'دعوة زفاف',
  });

  const location = [input.venue].filter(Boolean).join(' ').trim();
  if (location) params.set('location', location);

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
