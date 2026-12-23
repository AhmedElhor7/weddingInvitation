import type { AttendanceStatus } from '@/types/rsvp';

export interface AttendanceOptionsProps {
  value: AttendanceStatus | '';
  onChange: (value: AttendanceStatus) => void;
}
