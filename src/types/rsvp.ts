export type AttendanceStatus = 'yes' | 'no';

export interface RSVPCreateInput {
  guestName: string;
  attendanceStatus: AttendanceStatus;
  messageText?: string | null;
}

export interface RSVPRecord {
  id: string;
  guestName: string;
  attendanceStatus: AttendanceStatus;
  createdAt: string;
  messageText?: string | null;
}
