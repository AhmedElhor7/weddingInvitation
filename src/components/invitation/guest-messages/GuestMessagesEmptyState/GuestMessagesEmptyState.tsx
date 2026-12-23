import type { GuestMessagesEmptyStateProps } from './GuestMessagesEmptyState.types';

export function GuestMessagesEmptyState({
  message = 'ستظهر هنا كلمات أحبابنا بعد اعتمادها.',
}: GuestMessagesEmptyStateProps) {
  return (
    <p className="py-6 text-center font-tajawal text-sm text-muted">{message}</p>
  );
}
