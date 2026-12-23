'use client';

import { useCallback, useState } from 'react';
import { SectionNavigation } from '@/components/common/SectionNavigation/SectionNavigation';
import { ChatbotWidget } from '@/components/invitation/chatbot/ChatbotWidget/ChatbotWidget';
import { Countdown } from '@/components/invitation/countdown/Countdown/Countdown';
import { GuestMessagesSection } from '@/components/invitation/guest-messages/GuestMessagesSection/GuestMessagesSection';
import { InvitationContentSection } from '@/components/invitation/invitation-content/InvitationContentSection/InvitationContentSection';
import { MusicPlayer } from '@/components/invitation/music/MusicPlayer/MusicPlayer';
import { PalaceGate } from '@/components/invitation/palace-gate/PalaceGate/PalaceGate';
import { RSVPSection } from '@/components/invitation/rsvp/RSVPSection/RSVPSection';
import { ScratchReveal } from '@/components/invitation/scratch-reveal/ScratchReveal/ScratchReveal';
import { invitationSections } from '@/config/navigation';
import { useBackgroundMusic } from '@/hooks/useBackgroundMusic';
import type { WeddingRevealDate } from '@/types/wedding';
import type { InvitationExperienceProps } from './InvitationExperience.types';

export function InvitationExperience({ settings }: InvitationExperienceProps) {
  const [hasEntered, setHasEntered] = useState(false);
  const [revealDate, setRevealDate] = useState<WeddingRevealDate | null>(null);
  const [messagesRefresh, setMessagesRefresh] = useState(0);
  const { hasSource, isPlaying, start, toggle } = useBackgroundMusic();

  const handleRevealed = useCallback((date: WeddingRevealDate) => {
    setRevealDate(date);
  }, []);

  const handleRSVPSubmitted = useCallback(() => {
    setMessagesRefresh((value) => value + 1);
  }, []);

  if (!hasEntered) {
    return (
      <>
        <PalaceGate
          groomName={settings.groomName}
          brideName={settings.brideName}
          onEnter={start}
          onComplete={() => setHasEntered(true)}
        />
        <MusicPlayer isPlaying={isPlaying} hasSource={hasSource} onToggle={toggle} />
      </>
    );
  }

  return (
    <div className="relative min-h-dvh bg-ivory pb-20">
      <div className="mx-auto w-full max-w-5xl space-y-12 px-4 pt-8 sm:px-8 sm:pt-12">
        <SectionNavigation sections={invitationSections} />
        <InvitationContentSection settings={settings} />
        <ScratchReveal onRevealed={handleRevealed} />
        <Countdown revealDate={revealDate} />
        <RSVPSection onSubmitted={handleRSVPSubmitted} />
        <GuestMessagesSection refreshToken={messagesRefresh} />
      </div>
      <MusicPlayer isPlaying={isPlaying} hasSource={hasSource} onToggle={toggle} />
      <ChatbotWidget dateRevealed={revealDate !== null} />
    </div>
  );
}
