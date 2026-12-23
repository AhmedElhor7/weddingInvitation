'use client';

import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import { CountdownDisplay } from '@/components/invitation/countdown/CountdownDisplay/CountdownDisplay';
import { useWeddingCountdown } from '@/hooks/useWeddingCountdown';
import { getWeddingEventTimestamp } from '@/lib/date/wedding-date';
import type { CountdownProps } from './Countdown.types';

export function Countdown({ revealDate }: CountdownProps) {
  const timestamp = getWeddingEventTimestamp(
    revealDate?.weddingDate ?? null,
    revealDate?.weddingTime ?? null,
  );
  const parts = useWeddingCountdown(timestamp);

  if (!revealDate || timestamp === null || !parts) return null;

  return (
    <OrnamentalFrame className="mx-auto w-full max-w-2xl">
      <CountdownDisplay parts={parts} timeLabel={revealDate.displayTimeLabel} />
    </OrnamentalFrame>
  );
}
