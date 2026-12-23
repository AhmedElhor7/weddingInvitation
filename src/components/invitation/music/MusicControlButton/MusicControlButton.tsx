'use client';

import type { MusicControlButtonProps } from './MusicControlButton.types';

export function MusicControlButton({
  isPlaying,
  disabled = false,
  onToggle,
}: MusicControlButtonProps) {
  const label = disabled
    ? 'ستُضاف الموسيقى قريبًا'
    : isPlaying
      ? 'إيقاف الموسيقى المؤقت'
      : 'تشغيل الموسيقى';

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/70 bg-ivory/95 text-goldDark shadow-palace transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-goldDark disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPlaying ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M8 5.5v13l10-6.5L8 5.5Z" />
        </svg>
      )}
    </button>
  );
}
