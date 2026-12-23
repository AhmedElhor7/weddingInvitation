import { GoldLink } from '@/components/common/GoldLink/GoldLink';
import { approvedCopy } from '@/config/copy';
import type { WhatsAppButtonProps } from './WhatsAppButton.types';

export function WhatsAppButton({ url }: WhatsAppButtonProps) {
  if (!url) return null;

  return (
    <GoldLink href={url} target="_blank" rel="noopener noreferrer" variant="outline">
      {approvedCopy.whatsappAction}
    </GoldLink>
  );
}
