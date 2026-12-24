'use client';

import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { approvedCopy } from '@/config/copy';
import type { EnterInvitationButtonProps } from './EnterInvitationButton.types';

export function EnterInvitationButton({
  onEnter,
  disabled = false,
  className = '',
}: EnterInvitationButtonProps) {
  return (
    <GoldButton
      onClick={onEnter}
      disabled={disabled}
      className={`px-7 py-3.5 text-base shadow-palace sm:text-lg ${className}`}
    >
      {approvedCopy.enterInvitation}
    </GoldButton>
  );
}
