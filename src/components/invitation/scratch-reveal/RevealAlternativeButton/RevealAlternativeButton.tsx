import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import { approvedCopy } from '@/config/copy';
import type { RevealAlternativeButtonProps } from './RevealAlternativeButton.types';

export function RevealAlternativeButton({ onReveal }: RevealAlternativeButtonProps) {
  return (
    <GoldButton variant="outline" size="sm" onClick={onReveal}>
      {approvedCopy.scratchAccessibleAction}
    </GoldButton>
  );
}
