import { approvedCopy } from '@/config/copy';
import type { RSVPConfirmationProps } from './RSVPConfirmation.types';

export function RSVPConfirmation({
  message = approvedCopy.rsvpSuccess,
}: RSVPConfirmationProps) {
  return (
    <div
      role="status"
      className="rounded-xl border border-gold/50 bg-champagne/40 px-5 py-4 text-center font-amiri text-lg leading-relaxed text-olive"
    >
      {message}
    </div>
  );
}
