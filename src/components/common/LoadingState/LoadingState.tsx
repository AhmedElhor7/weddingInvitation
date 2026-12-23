import type { LoadingStateProps } from './LoadingState.types';

export function LoadingState({ label = 'جارٍ التحميل...', className = '' }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 py-8 font-tajawal text-sm text-muted ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-4 w-4 animate-spin rounded-full border-2 border-champagne border-t-gold"
      />
      <span>{label}</span>
    </div>
  );
}
