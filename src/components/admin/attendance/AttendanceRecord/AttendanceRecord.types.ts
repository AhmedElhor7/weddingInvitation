import type { RSVPRecord } from '@/types/rsvp';

export interface AttendanceRecordProps {
  record: RSVPRecord;
  onDelete: (id: string) => void;
}
