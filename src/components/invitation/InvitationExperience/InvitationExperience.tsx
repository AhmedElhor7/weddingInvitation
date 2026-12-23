'use client';

import { useState } from 'react';
import { SectionNavigation } from '@/components/common/SectionNavigation/SectionNavigation';
import { InvitationContentSection } from '@/components/invitation/invitation-content/InvitationContentSection/InvitationContentSection';
import { PalaceGate } from '@/components/invitation/palace-gate/PalaceGate/PalaceGate';
import { invitationSections } from '@/config/navigation';
import type { InvitationExperienceProps } from './InvitationExperience.types';

export function InvitationExperience({ settings }: InvitationExperienceProps) {
  const [hasEntered, setHasEntered] = useState(false);

  if (!hasEntered) {
    return (
      <PalaceGate
        groomName={settings.groomName}
        brideName={settings.brideName}
        onEnter={() => undefined}
        onComplete={() => setHasEntered(true)}
      />
    );
  }

  return (
    <div className="relative min-h-dvh bg-ivory pb-20">
      <div className="mx-auto w-full max-w-5xl space-y-12 px-4 pt-8 sm:px-8 sm:pt-12">
        <SectionNavigation sections={invitationSections} />
        <InvitationContentSection settings={settings} />
      </div>
    </div>
  );
}
