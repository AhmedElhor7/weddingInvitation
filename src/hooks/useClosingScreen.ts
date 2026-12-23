'use client';

import { useCallback, useEffect, useState } from 'react';

const CLOSING_SHOWN_KEY = 'closing-screen-shown';

export function useClosingScreen(eligible: boolean, enabled: boolean) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    if (!eligible || !enabled) return;
    try {
      if (window.sessionStorage.getItem(CLOSING_SHOWN_KEY) === 'true') return;
      window.sessionStorage.setItem(CLOSING_SHOWN_KEY, 'true');
    } catch {
      // Session Storage may be restricted; component state still shows it once.
    }
    setShouldShow(true);
  }, [eligible, enabled]);

  const dismiss = useCallback(() => setShouldShow(false), []);
  return { shouldShow, dismiss };
}
