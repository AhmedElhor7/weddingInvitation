import type { AttendanceCountProps } from './AttendanceCount.types';

export function AttendanceCount({ count }: AttendanceCountProps) {
  return (
    <span className="inline-flex min-w-10 items-center justify-center rounded-full border border-gold/50 bg-champagne/40 px-3 py-1 font-amiri text-lg text-goldDark tabular-nums">
      {count}
    </span>
  );
}
