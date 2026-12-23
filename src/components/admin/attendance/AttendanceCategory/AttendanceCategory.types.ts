import type { RSVPRecord } from '@/types/rsvp';

export interface AttendanceCategoryProps {
  title: string;
  records: RSVPRecord[];
  onDelete: (id: string) => void;
}
