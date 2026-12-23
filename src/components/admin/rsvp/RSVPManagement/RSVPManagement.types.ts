import type { RSVPRecord } from '@/types/rsvp';

export interface RSVPManagementProps {
  rsvps: RSVPRecord[];
  onDeleteRSVP: (id: string) => void;
}
