import { GoldLink } from '@/components/common/GoldLink/GoldLink';
import { approvedCopy } from '@/config/copy';
import type { GoogleMapsButtonProps } from './GoogleMapsButton.types';

export function GoogleMapsButton({ url }: GoogleMapsButtonProps) {
  if (!url) return null;

  return (
    <GoldLink href={url} target="_blank" rel="noopener noreferrer">
      {approvedCopy.googleMapsAction}
    </GoldLink>
  );
}
