import type { ErrorMessageProps } from './ErrorMessage.types';

export function ErrorMessage({ message, className = '' }: ErrorMessageProps) {
  return (
    <p
      role="alert"
      className={`rounded-xl border border-gold/40 bg-cream/70 px-4 py-3 font-tajawal text-sm text-olive ${className}`}
    >
      {message}
    </p>
  );
}
