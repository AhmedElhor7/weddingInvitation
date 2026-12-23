import { Bismillah } from '@/components/invitation/palace-gate/Bismillah/Bismillah';
import { approvedCopy } from '@/config/copy';
import type { InvitationHeadingProps } from './InvitationHeading.types';

export function InvitationHeading({
  title = approvedCopy.invitationTitle,
  bismillah = approvedCopy.bismillah,
}: InvitationHeadingProps) {
  return (
    <header className="text-center">
      <Bismillah text={bismillah} />
      <h1 className="mt-4 font-amiri text-3xl text-goldDark sm:text-4xl">{title}</h1>
      <div aria-hidden="true" className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-12 bg-gold/50" />
        <span className="h-2 w-2 rotate-45 border border-gold" />
        <span className="h-px w-12 bg-gold/50" />
      </div>
    </header>
  );
}
