import type { WeddingRevealDate } from '@/types/wedding';

export interface ScratchRevealProps {
  onRevealed: (revealDate: WeddingRevealDate) => void;
}
