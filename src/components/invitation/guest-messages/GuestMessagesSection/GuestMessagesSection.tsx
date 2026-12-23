'use client';

import { useEffect, useState } from 'react';
import { SectionTransition } from '@/components/common/SectionTransition/SectionTransition';
import { GuestMessagesList } from '@/components/invitation/guest-messages/GuestMessagesList/GuestMessagesList';
import { approvedCopy } from '@/config/copy';
import type { PublicGuestMessage } from '@/types/guest-message';
import type { GuestMessagesSectionProps } from './GuestMessagesSection.types';

export function GuestMessagesSection({ refreshToken = 0 }: GuestMessagesSectionProps) {
  const [messages, setMessages] = useState<PublicGuestMessage[]>([]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const response = await fetch('/api/guest-messages', { cache: 'no-store' });
        if (!response.ok) return;
        const payload = (await response.json()) as { messages?: PublicGuestMessage[] };
        if (active) setMessages(payload.messages ?? []);
      } catch {
        // Keep the section calm and non-blocking when offline.
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [refreshToken]);

  return (
    <SectionTransition id="messages" className="mx-auto w-full max-w-4xl space-y-6">
      <h2 className="text-center font-amiri text-3xl text-goldDark sm:text-4xl">
        {approvedCopy.guestMessagesTitle}
      </h2>
      <GuestMessagesList messages={messages} />
    </SectionTransition>
  );
}
