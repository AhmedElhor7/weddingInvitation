import { GuestMessageCard } from '@/components/invitation/guest-messages/GuestMessageCard/GuestMessageCard';
import { GuestMessagesEmptyState } from '@/components/invitation/guest-messages/GuestMessagesEmptyState/GuestMessagesEmptyState';
import type { GuestMessagesListProps } from './GuestMessagesList.types';

export function GuestMessagesList({ messages }: GuestMessagesListProps) {
  if (messages.length === 0) return <GuestMessagesEmptyState />;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {messages.map((message) => (
        <GuestMessageCard key={message.id} message={message} />
      ))}
    </div>
  );
}
