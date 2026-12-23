import type { RSVPRecord } from '@/types/rsvp';

export interface AttendanceManagementProps {
  rsvps: RSVPRecord[];
  onDeleteRSVP: (id: string) => void;
}
