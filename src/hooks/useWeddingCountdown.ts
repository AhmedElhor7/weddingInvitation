'use client';

import { useEffect, useState } from 'react';
import { getCountdownParts, type CountdownParts } from '@/lib/date/wedding-date';

export function useWeddingCountdown(targetTimestamp: number | null): CountdownParts | null {
  const [parts, setParts] = useState<CountdownParts | null>(() =>
    targetTimestamp === null ? null : getCountdownParts(targetTimestamp),
  );

  useEffect(() => {
    if (targetTimestamp === null) {
      setParts(null);
      return;
    }

    const update = () => setParts(getCountdownParts(targetTimestamp));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [targetTimestamp]);

  return parts;
}
