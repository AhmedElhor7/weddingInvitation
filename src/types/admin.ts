import type { WeddingSettingsFull, WeddingSettingsUpdateInput } from './wedding';
import type { RSVPRecord } from './rsvp';
import type { AdminGuestMessage } from './guest-message';

export type SettingsFieldName = keyof WeddingSettingsUpdateInput;
export type SettingsFieldHandler = (field: SettingsFieldName, value: string | null) => void;

export interface AdminDashboardData {
  settings: WeddingSettingsFull;
  rsvps: RSVPRecord[];
  messages: AdminGuestMessage[];
}

export interface ExportRow {
  guestName: string;
  attendanceStatus: 'نعم، سأحضر' | 'أعتذر عن الحضور';
  messageText: string;
  submittedAt: string;
  approvalStatus: string;
}
