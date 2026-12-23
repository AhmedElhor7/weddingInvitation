'use client';

import { useCallback, useEffect, useState } from 'react';
import type { WeddingRevealDate } from '@/types/wedding';

const REVEAL_STORAGE_KEY = 'wedding-date-revealed';

export function useScratchReveal() {
  const [revealDate, setRevealDate] = useState<WeddingRevealDate | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRevealDate = useCallback(async (persist: boolean) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/wedding/reveal-date', { cache: 'no-store' });
      if (!response.ok) throw new Error('تعذّر تحميل الموعد. يرجى المحاولة مرة أخرى.');

      const data = (await response.json()) as WeddingRevealDate;
      setRevealDate(data);
      setIsRevealed(true);
      if (persist) {
        window.localStorage.setItem(REVEAL_STORAGE_KEY, 'true');
      }
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : 'تعذّر تحميل الموعد. يرجى المحاولة مرة أخرى.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(REVEAL_STORAGE_KEY) === 'true') {
        void fetchRevealDate(false);
      }
    } catch {
      // Local Storage may be unavailable in private browsing contexts.
    }
  }, [fetchRevealDate]);

  const reveal = useCallback(() => {
    if (revealDate) {
      setIsRevealed(true);
      try {
        window.localStorage.setItem(REVEAL_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage restrictions.
      }
      return;
    }
    void fetchRevealDate(true);
  }, [revealDate, fetchRevealDate]);

  return { revealDate, isRevealed, isLoading, error, reveal };
}
