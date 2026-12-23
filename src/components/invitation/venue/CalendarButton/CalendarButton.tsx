import { GoldLink } from '@/components/common/GoldLink/GoldLink';
import { approvedCopy } from '@/config/copy';
import type { CalendarButtonProps } from './CalendarButton.types';

export function CalendarButton({ url }: CalendarButtonProps) {
  if (!url) return null;

  return (
    <GoldLink href={url} target="_blank" rel="noopener noreferrer" variant="outline">
      {approvedCopy.calendarAction}
    </GoldLink>
  );
}
