import type { PalaceOrnamentsProps } from './PalaceOrnaments.types';

export function PalaceOrnaments({ className = '' }: PalaceOrnamentsProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 flex justify-between px-3 pt-4 text-goldDark/60 sm:px-8 sm:pt-6 ${className}`}
    >
      <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-28 sm:w-28" fill="none">
        <path d="M4 116V60C4 29 29 4 60 4H116" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 116V62C18 38 38 18 62 18H116" stroke="currentColor" strokeWidth="0.9" />
        <path d="M60 34L70 44L60 54L50 44Z" stroke="currentColor" strokeWidth="1" />
        <path d="M34 60L44 70L34 80L24 70Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="60" cy="44" r="2" fill="currentColor" />
        <circle cx="34" cy="70" r="2" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 120 120" className="h-20 w-20 -scale-x-100 sm:h-28 sm:w-28" fill="none">
        <path d="M4 116V60C4 29 29 4 60 4H116" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 116V62C18 38 38 18 62 18H116" stroke="currentColor" strokeWidth="0.9" />
        <path d="M60 34L70 44L60 54L50 44Z" stroke="currentColor" strokeWidth="1" />
        <path d="M34 60L44 70L34 80L24 70Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="60" cy="44" r="2" fill="currentColor" />
        <circle cx="34" cy="70" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
