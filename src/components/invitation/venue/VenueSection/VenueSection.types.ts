import type { WeddingRevealDate, WeddingSettingsPublic } from '@/types/wedding';

export interface VenueSectionProps {
  settings: WeddingSettingsPublic;
  revealDate: WeddingRevealDate | null;
}
