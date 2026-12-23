import type { RSVPRecord } from '@/types/rsvp';

export interface RSVPRecordRowProps {
  record: RSVPRecord;
  onDelete: (id: string) => void;
}
