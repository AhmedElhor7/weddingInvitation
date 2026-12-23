import { OrnamentalFrame } from '@/components/common/OrnamentalFrame/OrnamentalFrame';
import type { GuestMessageCardProps } from './GuestMessageCard.types';

export function GuestMessageCard({ message }: GuestMessageCardProps) {
  return (
    <OrnamentalFrame className="h-full" innerClassName="h-full px-5 py-6 sm:px-7">
      <div className="space-y-3 text-center">
        <p className="font-amiri text-lg leading-[1.9] text-olive sm:text-xl">
          «{message.messageText}»
        </p>
        <p className="font-tajawal text-xs font-medium text-goldDark sm:text-sm">
          {message.guestName}
        </p>
      </div>
    </OrnamentalFrame>
  );
}
