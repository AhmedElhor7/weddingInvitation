import type { InvitationMessageProps } from './InvitationMessage.types';

export function InvitationMessage({ message }: InvitationMessageProps) {
  return (
    <p className="mx-auto max-w-2xl text-center font-tajawal text-base leading-[2] text-ink sm:text-lg">
      {message}
    </p>
  );
}
