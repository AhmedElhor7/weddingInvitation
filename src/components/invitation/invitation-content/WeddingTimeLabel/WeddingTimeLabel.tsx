import { approvedCopy } from '@/config/copy';
import type { WeddingTimeLabelProps } from './WeddingTimeLabel.types';

export function WeddingTimeLabel({
  label,
  detailsPlaceholder,
  closingWish,
}: WeddingTimeLabelProps) {
  return (
    <div className="space-y-3 text-center">
      <p className="font-amiri text-2xl text-goldDark sm:text-3xl">
        {approvedCopy.timePrefix} {label}
      </p>
      <p className="font-tajawal text-sm text-muted">{detailsPlaceholder}</p>
      <p className="font-amiri text-lg text-olive sm:text-xl">{closingWish}</p>
    </div>
  );
}
