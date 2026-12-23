import type { OrnamentalCornerProps } from './OrnamentalCorner.types';

export function OrnamentalCorner({ className = '' }: OrnamentalCornerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute h-8 w-8 text-gold/70 sm:h-10 sm:w-10 ${className}`}
      fill="none"
    >
      <path d="M2 46V14C2 7.4 7.4 2 14 2H46" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 39V16C9 12.1 12.1 9 16 9H39" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M14 26C19 26 22 23 22 18C22 14 19 11 15 11C12 11 10 13 10 16C10 18.5 12 20 14.5 20"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="14" cy="14" r="1.4" fill="currentColor" />
    </svg>
  );
}
