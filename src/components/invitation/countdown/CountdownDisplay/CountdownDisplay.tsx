import { CountdownUnit } from '@/components/invitation/countdown/CountdownUnit/CountdownUnit';
import { approvedCopy } from '@/config/copy';
import type { CountdownDisplayProps } from './CountdownDisplay.types';

export function CountdownDisplay({ parts, timeLabel }: CountdownDisplayProps) {
  return (
    <div className="space-y-5 text-center">
      <p className="font-amiri text-xl text-goldDark">{approvedCopy.timePrefix} {timeLabel}</p>
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <CountdownUnit value={parts.days} label="أيام" />
        <CountdownUnit value={parts.hours} label="ساعات" />
        <CountdownUnit value={parts.minutes} label="دقائق" />
        <CountdownUnit value={parts.seconds} label="ثوانٍ" />
      </div>
    </div>
  );
}
